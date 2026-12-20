import tempfile
import unittest
from pathlib import Path
from skill_review import perform
from memory_io import exclusive_writer
from memory_promoter import promote_to_memory


class ReviewTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.item = dict(title="Probe", when="New client", method="Read a fixture", evidence="Exact match")

    def test_review(self):
        self.assertIsNone(perform("preview", self.item, self.root)["existing"])
        self.assertEqual(list(self.root.iterdir()), [])
        promote_to_memory("other", "Keep me", "Old entry", root=self.root)
        path = self.root / "memory/REVIEW_QUEUE.md"
        before = path.read_bytes()
        item = perform("submit", self.item, self.root)
        duplicate = dict(self.item, method="READ  a fixture", evidence="Another client")
        self.assertFalse(perform("submit", duplicate, self.root)["added"])
        decision = dict(id=item["id"], reason="Confirmed")
        perform("accept", decision, self.root)
        self.assertEqual(perform("list", root=self.root)[item["id"]]["status"], "accepted")
        with self.assertRaises(ValueError):
            perform("reject", decision, self.root)
        self.assertTrue(path.read_bytes().startswith(before))
        self.assertFalse((self.root / "skills").exists())

    def test_reject(self):
        item = perform("submit", self.item, self.root)
        decision = dict(id=item["id"], reason="Too specific")
        self.assertEqual(perform("reject", decision, self.root)["entry"]["status"], "rejected")

    def test_coverage_requires_same_proposal_and_exact_revision(self):
        refs = [dict(task=name, revision=4, step="probe") for name in ("a", "b")]
        report = dict(total=1, matches=[dict(checks=refs)])
        def scan():
            return perform("coverage", report, self.root)
        self.assertEqual(scan()["unmatched"], report["matches"])
        self.assertFalse((self.root / "memory").exists())
        for name in ("a", "b"):
            perform("submit", dict(self.item, title=name, method=name,
                    evidence=f"{name} revision 4 step probe"), self.root)
        self.assertFalse(scan()["linked"])
        entry = perform("submit", dict(self.item,
            evidence="b revision 4, step probe and a revision 4 step probe."), self.root)
        self.assertEqual(scan()["linked"][0]["proposals"], {entry["id"]: "pending"})
        refs[0]["revision"] = 5
        self.assertFalse(scan()["linked"])
        report["total"] = 11
        with self.assertRaises(ValueError):
            scan()

    def test_invalid(self):
        for bad in ("", "bad\nheading", "ghp_"+"x"*25, "<!-- candidate -->"):
            with self.assertRaises(ValueError):
                perform("submit", dict(self.item, evidence=bad), self.root)
        self.assertFalse((self.root / "memory").exists())

    def test_writer_contention(self):
        path = self.root / "memory/REVIEW_QUEUE.md"
        with exclusive_writer(path):
            with self.assertRaises(FileExistsError):
                perform("submit", self.item, self.root)
            self.assertFalse(path.exists())
        self.assertTrue(perform("submit", self.item, self.root)["added"])


if __name__ == "__main__":
    unittest.main()
