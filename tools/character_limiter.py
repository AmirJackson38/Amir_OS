#!/usr/bin/env python3
"""Report legacy sizes. Never truncate or rewrite durable memory."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LIMITS = {
    "memory/archive/CURRENT_STATE_v2.md": 1500,
    "projects/ACTIVE_PROJECT_v2.md": 1500,
    "memory/archive/DECISIONS_v2.md": 1000,
    "memory/archive/LESSONS_v2.md": 1000,
    "memory/archive/SESSION_LOG_v2.md": 2500,
}


def inspect_sizes(root=ROOT):
    rows = []
    for name, old_budget in LIMITS.items():
        path = Path(root) / name
        if not path.exists() and name.startswith("memory/archive/"):
            fallback = Path(root) / "memory" / Path(name).name
            if fallback.exists():
                path = fallback
        size = len(path.read_text(encoding="utf-8-sig")) if path.exists() else None
        rows.append((name, size, old_budget))
    return rows


def main():
    for name, size, old_budget in inspect_sizes():
        print(f"{name}: {size if size is not None else 'missing'} chars; legacy briefing budget {old_budget}")
    print("Source records preserved. Generate bounded context with continuity_bootstrap_v2.py.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
