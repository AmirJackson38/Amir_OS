import json
import tempfile
import shutil
import subprocess
import unittest
from pathlib import Path
from unittest.mock import patch

from publish_skill import publish
from skill_review import perform
from memory_io import atomic_write


class Publisher(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name).resolve()
        (self.root / "skills").mkdir()
        self.manifest = self.root / "manifest.json"
        self.manifest.write_text('{"skills":[],"workflows":[]}', encoding="utf-8")
        self.key = perform("submit", dict(title="Compare", when="Testing a reader",
                           method="Compare the fixture.", evidence="PRIVATE"), self.root)["id"]
        self.decision = dict(id=self.key, reason="LOCAL")
        self.path = self.root / "skills/tars-reader/SKILL.md"

    def register(self, apply=True):
        return publish(self.key, "tars-reader", self.root, apply)

    def test_gate(self):
        with self.assertRaises(ValueError):
            self.register()
        perform("reject", self.decision, self.root)
        with self.assertRaises(ValueError):
            self.register()
        self.assertFalse(self.path.exists())

    def test_publish(self):
        perform("accept", self.decision, self.root)
        preview = self.register(False)
        self.assertFalse(self.path.exists())
        self.assertEqual(self.register()["status"], "registered")
        self.assertEqual(self.register()["status"], "verified")
        text = self.path.read_text(encoding="utf-8")
        self.assertEqual(preview["text"], text)
        self.assertNotRegex(text, "PRIVATE|LOCAL")
        self.assertEqual(json.loads(self.manifest.read_text())["skills"], [preview["skill"]])
        self.path.write_text("hand edit")
        with self.assertRaises(ValueError):
            self.register()
        self.assertEqual(self.path.read_text(), "hand edit")

    def test_conflicts(self):
        perform("accept", self.decision, self.root)
        with self.assertRaises(ValueError):
            publish(self.key, "../bad", self.root, True)
        self.path.parent.mkdir()
        with self.assertRaises(ValueError):
            self.register()

    def test_fresh_catalog(self):
        perform("accept", self.decision, self.root)
        row = self.register()["skill"]
        tools = self.root / "tools"
        tools.mkdir()
        bridge = tools / "tars_workflows.mjs"
        shutil.copyfile(Path(__file__).with_name(bridge.name), bridge)
        command = ["node", str(bridge)]
        exported = json.loads(subprocess.check_output(command + ["export"], timeout=10))
        self.assertEqual(len(exported), 1)
        doc = exported[0]
        for key in ("id", "version", "sha256"):
            self.assertEqual(doc[key], row[key])
        self.assertEqual(doc["text"], self.path.read_text(encoding="utf-8"))
        request = dict(jsonrpc="2.0", id=1, method="tools/call",
                       params=dict(name="tars_catalog", arguments=dict(id=row["id"])))
        reply = json.loads(subprocess.check_output(command + ["mcp"],
                           input=(json.dumps(request)+"\n").encode(), timeout=10))
        self.assertEqual(json.loads(reply["result"]["content"][0]["text"]), doc)

    def test_failed_registration(self):
        perform("accept", self.decision, self.root)
        def write(path, text):
            if path == self.manifest:
                raise OSError("simulated failure")
            atomic_write(path, text)
        with patch("publish_skill.atomic_write", write), self.assertRaises(OSError):
            self.register()
        self.assertFalse(self.path.parent.exists())
        self.assertFalse(json.loads(self.manifest.read_text())["skills"])


if __name__ == "__main__":
    unittest.main()
