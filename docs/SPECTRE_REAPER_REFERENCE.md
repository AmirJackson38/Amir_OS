# Spectre (AMIR-JACKSON) & REAPER Studio Continuity Reference

Last verified: 2026-12-15. Never commit private SSH keys, passwords, or tokens here; this file stores non-secret connection topology, paths, and studio conventions so any assistant harness can resume work immediately.

## 1. SSH & Host Access (from ThinkPad)

- **SSH Config Alias:** `spectre` (also `AMIR-JACKSON`), configured in `C:\Users\Admin\.ssh\config`
- **Target:** `AMIRJ@10.0.0.105` (Xfinity upstream Wi-Fi/LAN segment `10.0.0.0/24`)
- **Key File Path:** `~/.ssh/id_ed25519` (`IdentitiesOnly yes`; private key stays only on local disk)
- **Quick Probe:**
  ```powershell
  ssh -T -o BatchMode=yes -o ConnectTimeout=10 spectre "hostname"
  ```
- **Session 0 Interactive UI Rule:** OpenSSH commands run in Windows Session 0 and cannot interact directly with REAPER's GUI windows. To launch REAPER or automate/inspect REAPER windows, register and run a short-lived `Interactive` Scheduled Task as `AMIR-JACKSON\AMIRJ` and unregister it right after.

## 2. Measured Hardware & Drivers (2026-12-14 CIM)

- **Model:** `HP Spectre x360 Convertible 15-df1xxx`
- **CPU:** `Intel(R) Core(TM) i7-10510U CPU @ 1.80GHz` (4 cores / 8 logical processors)
- **RAM:** `16 GB` (`16,887,803,904` bytes)
- **GPUs:** `NVIDIA GeForce MX250` (`2 GB`) + `Intel(R) UHD Graphics` (`1 GB`)
- **Storage:** `SK hynix PC601 HFS512GD9TNG-L2A0A` (~512 GB NVMe) + `256 GB` SDXC card
- **OS / Power:** Windows 11 Home (`10.0.26200` build `26200`), active power plan `High performance`
- **Sound Devices / ASIO Registry:** `Realtek High Definition Audio`, `Intel(R) Smart Sound Technology`, `Intel(R) Display Audio`; ASIO drivers registered: `Focusrite USB ASIO`, `Focusrite Thunderbolt ASIO`, `ASIO4ALL v2`

## 3. REAPER, Python & MCP Paths on Spectre

| Component | Path / Command |
|---|---|
| Python 3.12 | `C:\Users\AMIRJ\AppData\Local\Programs\Python\Python312\python.exe` |
| REAPER Executable | `C:\Program Files\REAPER (x64)\reaper.exe` (v7.16) |
| REAPER Resource Dir | `C:\Users\AMIRJ\AppData\Roaming\REAPER` |
| REAPER Media Dir | `C:\Users\AMIRJ\Documents\REAPER Media` |
| Project Templates | `C:\Users\AMIRJ\AppData\Roaming\REAPER\ProjectTemplates` |
| FX Browser Cleanup Script | `C:\Users\AMIRJ\tools\clean_reaper_fx_list.py` (`--apply --hide-waves-mono`, REAPER closed) |
| REAPER Daemon / Bridge | `C:\Users\AMIRJ\tools\reaper-daemon` (`reaper_mcp.py`, `bridge\heartbeat.json`, `bridge\bridge_config.json`) |
| Local Antigravity MCP Config | `C:\Users\Admin\.gemini\config\mcp_config.json` (`reaper-spectre` via SSH stdio) |
| SWS Extension | `C:\Users\AMIRJ\AppData\Roaming\REAPER\UserPlugins\reaper_sws-x64.dll` |

## 4. Amir Jackson Studio Profile & Mixing Conventions

- **Credits / Metadata Identity:** **Amir Jackson** — Artist / Vocalist / Rapper, Songwriter (Lyricist), Mixing Engineer, Mastering Engineer. Beats are produced externally (other producers or 2-track stereo rips; never Amir). Occasional featured vocalists (`FEATURE` track).
- **Audio & Gain-Staging Standards:**
  - Sample rate / bit depth: `48000 Hz` / `24-bit WAV` (matching raw vocal takes).
  - Beats (2-track stereo WAV/MP3): **`-11.0 dB` pre-fader trim** (`JS: Volume Adjustment`) so the beat fader stays at unity (`0.0 dB`) with proper headroom and consistent sidechain/bus gain staging.
  - Waves format policy: Use **`Stereo`** VST3 (`WaveShell 14.x`) by default on REAPER 2-channel tracks and buses; `1,054` duplicate/v11/Mono/Mono-Stereo/Surround/Acqua-ZL/VST2 entries are `#`-hidden safely without deleting any files from disk.
  - Delay/Reverb & Beat Pocket Sidechaining: `VOX BUS` sidechains into `BEAT` (ch 3/4) for subtle vocal-pocket ducking, and lead vocals sidechain into time-based FX sends (`FX PLATE`, `FX HALL`, `FX 1/4 DELAY`, `FX 1/8 THROW`) so effects breathe between bars and bloom in gaps.
- **Obsidian Mixing Reference Note:** `C:\Users\Admin\Documents\Amir's Obsidian Vault\04 Knowledge Base\Audio & Mixing\Vocal Mixing Audit - Bag Boy Session (2026-12-14).md`

## 5. Render Metadata & Bridge Operational Lessons (2026-12-15)

- **"Embed Metadata" flag:** ReaScript `GetSetProjectInfo(proj, 'RENDER_SETTINGS', …)` bit **512** toggles *Embed Metadata*. The RPP stores it as the key **`RENDER_STEMS <mask>`** — searching RPP text for `RENDER_SETTINGS` gives a false negative. `reaper.ini` `projrenderstems` is the global default. cfillion masks: `SETTINGS_OPTIONS_MASK=0x6F14`, `SETTINGS_SOURCE_MASK=0x10EB`. Verified template now contains `RENDER_STEMS 512`; new tabs read back `settings:512`, author `Amir Jackson`, pattern `$project - $author`.
- **Tag verification (live):** WAV render from a template tab produced a 4,033,566-byte file with `bext` 602 (Description "Amir Jackson session", Originator "Amir Jackson", Date), `iXML` 222, `id3` 346 and `LIST INFO` 198 (IART/ICMT/ICOP/ICRD/IENG/IGNR/INAM/ISFT). Pre-fix renders had none of these chunks. FLAC (Vorbis comments) and MP3 (ID3) rows are configured in the template but were **not live-rendered**: switching render format via a raw 4-char `RENDER_FORMAT` chunk raises a modal Render Error dialog; test through the GUI or a proper saved RENDER_FORMAT chunk before relying on it.
- **Bridge blocking on project load/save:** `reaper.Main_openProject` inside `run_script` blocks the bridge for the whole load (~147 s observed); the client `--wait` deadline is 30 s, the reply lands later in `outbox\<id>.json`, the heartbeat goes STALE, and the `__startup.lua` watchdog revives the bridge within minutes. Wait, then `reaperd.py status` before any retry. Never resend a used command id — duplicate ids collide with an existing outbox reply; create a new id.
- **SaveProjectEx limitation (v7.16):** `reaper.Main_SaveProjectEx(proj, path, 0)` returns nil and does **not** bind the project path. The daemon `save_project` then raises `SAVE_UNSAFE` ("the open project has never been saved… would open a Save As dialog and block the bridge"). Workaround for unsaved tabs: `reaper.MarkProjectDirty(proj, false)` then send action 40860 (clean tabs close without prompting).
- **`save_project_as` does not clean either (options 8):** the bridge `save_project_as` wrapper calls `Main_SaveProjectEx(0, path, 8)`, writes the file fine, but the tab still titles `[unsaved project]` and remains dirty — a following 40860 close raises the `REAPER Query` save prompt and blocks the bridge until answered `&No` via the Session-1 helper (verified 2026-12-15 during vocal-chain build; artifacts were already on disk). Plan closes accordingly: save first, then expect/click-through the prompt, and confirm tab state by `get_context` afterwards.
- **Artist vocal chains installed (2026-12-15):** muted reference tracks `CHAIN - DRAKE (40)` / `CHAIN - FUTURE (Firkins)` / `CHAIN - TORY LANEZ` / `CHAIN - RODDY RICCH` appended at indices 35–38 of the Hip-Hop template (322,003 → 387,611 B; SHA256 `54DE43E1…`); backup `.bak-20261215-vocalchains`; `VC - *.RfxChain` exports in FXChains. See `memory/sessions/SESSION_2026-12-15_REAPER_VOCALCHAINS.md`.
- **Modal dialogs from Session 1:** enumerate with EnumWindows P/Invoke; REAPER prompts use class `#32770` titled `REAPER Query`. Read child buttons/static text, then `PostMessage(hButton, BM_CLICK=0x00F5, …)`. Save prompt reads `Save project <name> before closing?` with `&Yes`/`&No`/`Cancel`; answer `&No` for template-path tabs so a pre-fix in-memory copy cannot overwrite (revert) the fixed template on disk.
- **Project tab actions:** 40859 = new tab (loads default template), 40860 = close **active** tab (closing activates the left neighbour), 40886 = close all. Closing a dirty project blocks the bridge inside the save prompt; always confirm final state with `EnumProjects` afterwards.
- **Scheduled-task/interactive UI rule additions:** the interactive task needs `New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries` (host runs on battery), and dialogs can be inspected/clicked only from that Session 1 helper.
- **SSH quoting on this pair:** wrap remote PowerShell in single quotes (`ssh AMIRJ@10.0.0.105 'powershell -NoProfile -Command "…"'`); `tasklist /FI`, `timeout /t` and similar cmd forms fail or block over this channel — use `Get-Process` / `Start-Sleep`.
- **Gate restore recipe:** `python setup/install.py --no-audio-writes --no-project-save --no-script-execution`, then send a `reload_bridge` command JSON (fresh id). Verify `bridge_config.json` shows all three false and that a `run_script` is refused with `SCRIPT_BLOCKED` before leaving the machine.
