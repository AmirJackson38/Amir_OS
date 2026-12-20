"""Portable, manual review of reusable techniques. No skill installation."""
import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

from continuity_bootstrap_v2 import redact
from memory_io import exclusive_writer
from memory_promoter import _queue_candidate

ROOT = Path(__file__).resolve().parents[1]
FIELDS = {"title", "when", "method", "evidence"}


def clean(value):
    if not isinstance(value, str) or not 0 < len(value.strip()) <= 1000:
        raise ValueError("Provide 1–1000 characters per field")
    if redact(value) != value or any(c in value for c in "<>\r\n"):
        raise ValueError("Remove credentials, markup delimiters and line breaks")
    return " ".join(value.split())


def entries(root):
    path = root / "memory/REVIEW_QUEUE.md"
    result = {}
    if not path.exists():
        return result
    for block in re.split(r"(?m)^<!-- candidate:[a-f0-9]{20} -->$", path.read_text(encoding="utf-8-sig")):
        tag = re.search(r"(?m)^- Requested category: skill-(proposal|decision) ([a-f0-9]{20})$", block)
        if not tag:
            continue
        kind, key = tag.groups()
        payload = json.loads(block[tag.end():].strip().splitlines()[0])
        if kind == "proposal":
            result[key] = dict(payload, status="pending")
        elif key in result:
            result[key].update(payload)
    return result


def coverage(report, proposals):
    """Both exact checkpoint references must occur in a single proposal."""
    if not isinstance(report, dict) or not isinstance(report.get("matches"), list):
        raise ValueError("Expected a discovery report")
    if report.get("total") != len(report["matches"]):
        raise ValueError("Incomplete discovery report. Use --discover-all")
    refs = {}
    for key, proposal in proposals.items():
        refs[key] = set(re.findall(
            r"(?<![\w-])([a-z0-9-]+) revision (\d+),? step ([a-z0-9-]+)(?![\w-])",
            proposal["evidence"]))
    linked, unmatched = [], []
    for match in report["matches"]:
        try:
            checks = match["checks"]
            pair = {(c["task"], str(c["revision"]), c["step"]) for c in checks}
        except (KeyError, TypeError) as exc:
            raise ValueError("Malformed checkpoint reference") from exc
        if len(checks) != 2 or len({ref[0] for ref in pair}) != 2:
            raise ValueError("Expected two distinct tasks")
        ids = [key for key, known in refs.items() if pair <= known]
        if ids:
            linked.append({"checks": checks, "proposals": {k: proposals[k]["status"] for k in ids}})
        else:
            unmatched.append(match)
    return {"total": len(report["matches"]), "linked": linked, "unmatched": unmatched}


def perform(action, data=None, root=ROOT):
    if action == "coverage":
        return coverage(data, entries(root))
    if action == "list":
        return entries(root)
    if action in ("preview", "submit"):
        if not isinstance(data, dict) or set(data) != FIELDS:
            raise ValueError("Expected title, when, method and evidence")
        record = {field: clean(data[field]) for field in sorted(FIELDS)}
        identity = [record[field].casefold() for field in ("when", "method")]
        key = hashlib.sha256(json.dumps(identity).encode()).hexdigest()[:20]
        if action == "preview":
            return dict(id=key, existing=entries(root).get(key), proposal=record)
        kind, title, source = "proposal", record["title"], "Submitted technique"
    elif action in ("accept", "reject"):
        key = data["id"]
        record = {"status": action + "ed", "reason": clean(data["reason"])}
        kind, title, source = "decision", f"Review of {key}", "Manual review"
    else:
        raise ValueError("Unknown action")
    with exclusive_writer(root / "memory/REVIEW_QUEUE.md"):
        existing = entries(root).get(key)
        if kind == "proposal" and existing:
            return dict(id=key, added=False, existing=existing)
        if kind == "decision" and (not existing or existing["status"] != "pending"):
            raise ValueError("Expected a pending proposal ID")
        added = _queue_candidate(f"skill-{kind} {key}", title,
                                  json.dumps(record, ensure_ascii=False), source, root)
        return dict(id=key, added=added, entry=entries(root)[key])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="action", required=True)
    commands.add_parser("list")
    for name in ("preview", "submit", "coverage"):
        commands.add_parser(name).add_argument("file", type=Path)
    for name in ("accept", "reject"):
        sub = commands.add_parser(name)
        sub.add_argument("id")
        sub.add_argument("reason")
    args = parser.parse_args()
    try:
        data = vars(args)
        if hasattr(args, "file"):
            data = json.load(sys.stdin) if str(args.file) == "-" else json.loads(args.file.read_text(encoding="utf-8-sig"))
        print(json.dumps(perform(args.action, data), indent=2))
    except (ValueError, OSError) as error:
        parser.error(str(error))
