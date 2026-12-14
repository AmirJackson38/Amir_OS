"""Validate Markdown wikilinks and native/plugin template configuration without writing files."""
import argparse
import json
import re
from pathlib import Path

DYNAMIC_TOKENS = ("{{", "<%", "${", "' +", '" +')


def _is_dynamic_target(target):
    return any(tok in target for tok in DYNAMIC_TOKENS)


def _check_plugin_templates(root, errors):
    quickadd_path = root / ".obsidian" / "plugins" / "quickadd" / "data.json"
    if quickadd_path.is_file():
        qa = json.loads(quickadd_path.read_text(encoding="utf-8-sig"))
        for choice in qa.get("choices", []):
            name = choice.get("name", choice.get("id", "unknown"))
            tpl = choice.get("templatePath")
            if tpl and not (root / tpl).is_file():
                errors.append(f"quickadd ({name}): missing templatePath {tpl}")
            create_cfg = choice.get("createFileIfItDoesntExist") or {}
            if create_cfg.get("createWithTemplate") and create_cfg.get("template"):
                ctpl = create_cfg["template"]
                if not (root / ctpl).is_file():
                    errors.append(f"quickadd ({name}): missing capture template {ctpl}")

    templater_path = root / ".obsidian" / "plugins" / "templater-obsidian" / "data.json"
    if templater_path.is_file():
        tp = json.loads(templater_path.read_text(encoding="utf-8-sig"))
        tfolder = tp.get("templates_folder")
        if tfolder and not (root / tfolder).is_dir():
            errors.append(f"templater: templates_folder missing {tfolder}")
        for entry in tp.get("folder_templates", []):
            folder = entry.get("folder", "")
            tpl = entry.get("template", "")
            if folder and folder != "/" and not (root / folder).is_dir():
                errors.append(f"templater: folder missing {folder}")
            if tpl and not (root / tpl).is_file():
                errors.append(f"templater: missing folder template {tpl}")


def check_vault(root):
    root = Path(root)
    notes = list(root.rglob("*.md"))
    index = {}
    for note in notes:
        if ".obsidian" in note.parts or ".trash" in note.parts:
            continue
        index.setdefault(note.stem.casefold(), []).append(note)
    errors = []
    links = 0
    skipped_dynamic = 0
    for note in notes:
        if ".obsidian" in note.parts or ".trash" in note.parts:
            continue
        content = note.read_text(encoding="utf-8-sig")
        for match in re.finditer(r"\[\[([^\]|#]+)(?:[^\]]*)\]\]", content):
            target = match.group(1).strip()
            if _is_dynamic_target(target):
                skipped_dynamic += 1
                continue
            if "/" in target:
                candidate = root / (target if target.endswith(".md") else target + ".md")
                found = candidate.is_file()
            else:
                found = target.casefold() in index or target.removesuffix(".md").casefold() in index
            links += 1
            if not found:
                errors.append(f"{note.relative_to(root)} -> {target}")
    for config_name in ("daily-notes.json", "templates.json"):
        config_path = root / ".obsidian" / config_name
        config = json.loads(config_path.read_text(encoding="utf-8-sig"))
        if not (root / config["folder"]).is_dir():
            errors.append(f"{config_name}: folder missing")
        if config.get("template") and not (root / (config["template"] + ".md")).is_file():
            errors.append(f"{config_name}: template missing")
    _check_plugin_templates(root, errors)
    print(f"{len(index)} note names; {links} wikilinks checked ({skipped_dynamic} template expressions skipped); {len(errors)} error(s).")
    for error in errors:
        print(error)
    return 1 if errors else 0


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("vault", type=Path)
    raise SystemExit(check_vault(parser.parse_args().vault))
