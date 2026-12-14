"""One-shot, bounded Blink live-view probe. No secrets or media are printed/saved.

Run only within the existing Home Assistant container after an explicit checkpoint.
It reads the already configured Blink entry in that container, starts one camera
for at most ~20 seconds, and reports only whether transport-stream bytes arrived.
"""

import asyncio
from contextlib import suppress
import json
import logging
from pathlib import Path

from aiohttp import ClientSession, ClientTimeout
from blinkpy import api
from blinkpy.auth import Auth
from blinkpy.blinkpy import Blink
from blinkpy.livestream import BlinkLiveStream


CAMERA_NAME = "Door Bell"
CONFIG_ENTRIES = Path("/config/.storage/core.config_entries")


async def probe():
    config = json.loads(CONFIG_ENTRIES.read_text(encoding="utf-8"))
    entries = [
        entry
        for entry in config["data"]["entries"]
        if entry.get("domain") == "blink" and not entry.get("disabled_by")
    ]
    if len(entries) != 1:
        print("result=blink_entry_count_unexpected")
        return

    session = ClientSession(timeout=ClientTimeout(total=30))
    stream = None
    feed = None
    stage = "auth_init"
    try:
        blink = Blink(session=session)
        blink.auth = Auth(dict(entries[0]["data"]), no_prompt=True, session=session)
        stage = "blink_start"
        await asyncio.wait_for(blink.start(), timeout=35)
        stage = "camera_lookup"
        camera = blink.cameras.get(CAMERA_NAME)
        if camera is None or camera.camera_type != "doorbell":
            print("result=selected_doorbell_not_found")
            return

        stage = "liveview_request"
        response = await asyncio.wait_for(
            api.request_camera_liveview(
                blink, camera.network_id, camera.camera_id, camera.camera_type
            ),
            timeout=25,
        )
        print("liveview_response_keys=" + ",".join(sorted(response.keys())))
        code = response.get("code")
        print("liveview_code=" + str(code if type(code) is int else "non_numeric"))
        message = str(response.get("message") or "").lower()
        category = next(
            (word for word in ("update", "busy", "unauthorized", "unsupported", "subscription") if word in message),
            "other",
        )
        print("liveview_message_category=" + category)
        if not isinstance(response.get("server"), str):
            print("result=no_stream_server")
            return
        if not response["server"].startswith("immis://"):
            print("result=unexpected_stream_protocol")
            return
        stream = BlinkLiveStream(camera, response)
        stage = "local_relay"
        await stream.start(host="127.0.0.1")
        feed = asyncio.create_task(stream.feed())
        port = stream.socket.getsockname()[1]
        reader, writer = await asyncio.wait_for(
            asyncio.open_connection("127.0.0.1", port), timeout=5
        )
        stage = "receive_bytes"
        try:
            data = bytearray()
            deadline = asyncio.get_running_loop().time() + 20
            while len(data) < 188 * 100 and asyncio.get_running_loop().time() < deadline:
                remaining = deadline - asyncio.get_running_loop().time()
                try:
                    chunk = await asyncio.wait_for(reader.read(1316), timeout=remaining)
                except TimeoutError:
                    break
                if not chunk:
                    break
                data.extend(chunk)
            print(f"camera=DoorBell bytes_received={len(data)}")
            print(f"mpeg_ts_sync={bool(data and data[0] == 0x47)}")
        finally:
            writer.close()
            with suppress(Exception):
                await writer.wait_closed()
    except Exception as exc:  # Avoid printing exceptions containing Blink URLs/tokens.
        trace = exc.__traceback__
        while trace is not None and trace.tb_next is not None:
            trace = trace.tb_next
        print(
            f"result=probe_error stage={stage} type={type(exc).__name__} "
            f"source={Path(trace.tb_frame.f_code.co_filename).name if trace else 'unknown'} "
            f"line={trace.tb_lineno if trace else 0}"
        )
    finally:
        if stream is not None:
            stream.stop()
        if feed is not None:
            feed.cancel()
            with suppress(asyncio.CancelledError, Exception):
                await asyncio.wait_for(feed, timeout=5)
        await session.close()


if __name__ == "__main__":
    logging.disable(logging.CRITICAL)
    try:
        asyncio.run(asyncio.wait_for(probe(), timeout=90))
    except TimeoutError:
        print("result=overall_timeout")
