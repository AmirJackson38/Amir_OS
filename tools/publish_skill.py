"""Register a reviewed Markdown skill locally, without installing client hooks."""
import argparse
import hashlib
import json
import re

from memory_io import atomic_write, exclusive_writer
from skill_review import ROOT, FIELDS, entries, perform


def publish(key, name, root=ROOT, apply=False):
    if not re.fullmatch(r"tars-[a-z0-9]+(?:-[a-z0-9]+)*", name) or len(name) > 64:
        raise ValueError("Expected a lowercase tars- name of up to 64 characters")
    manifest = root / "manifest.json"
    with exclusive_writer(manifest):
        record = entries(root).get(key)
        if not record or record.get("status") != "accepted":
            raise ValueError("Expected an accepted proposal ID")
        draft = perform("preview", {k: record[k] for k in FIELDS}, root)
        if draft["id"] != key:
            raise ValueError("Proposal no longer matches its ID")
        item = draft["proposal"]
        description = json.dumps(item["when"], ensure_ascii=False)
        text = (f"---\nname: {name}\ndescription: {description}\n---\n\n"
                f"# {item['title']}\n\n{item['method']}\n\n"
                "Report the observed result and any untested behavior. "
                "Use only actions authorized for the current task.\n\n"
                f"Version 1.0.0 · Proposal `{key}`\n")
        path = root / "skills" / name / "SKILL.md"
        if path.resolve() != path:
            raise ValueError("Unexpected linked skill path")
        row = dict(id=name, path=f"skills/{name}/SKILL.md", version="1.0.0",
                   requires=[], proposal=key, sha256=hashlib.sha256(text.encode()).hexdigest())
        original = manifest.read_text(encoding="utf-8")
        catalog = json.loads(original)
        for prior in catalog["skills"] + catalog["workflows"]:
            if prior.get("proposal") == key or prior["id"] == name:
                if prior == row and path.read_text(encoding="utf-8") == text:
                    return dict(status="verified", skill=row)
                raise ValueError("Existing registration or changed content")
        if path.parent.exists():
            raise ValueError("Skill directory already exists")
        if not apply:
            return dict(status="preview", skill=row, text=text)
        catalog["skills"].append(row)
        path.parent.mkdir()
        try:
            atomic_write(path, text)
            if manifest.read_text(encoding="utf-8") != original:
                raise ValueError("Catalog changed during registration")
            atomic_write(manifest, json.dumps(catalog, indent=2, ensure_ascii=False) + "\n")
        except Exception:
            if path.exists() and path.read_text(encoding="utf-8") == text:
                path.unlink()
            path.parent.rmdir()
            raise
        return dict(status="registered", skill=row)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("id")
    parser.add_argument("name")
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    try:
        print(json.dumps(publish(args.id, args.name, apply=args.apply), indent=2))
    except (ValueError, OSError, KeyError) as exc:
        parser.error(str(exc))
