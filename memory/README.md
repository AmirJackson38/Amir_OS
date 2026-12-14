# Memory index

Non-authoritative map. `MEMORY_PROTOCOL.md` governs ownership and authority. Files here are records and historical context, not automatic load candidates.

## Read when relevant

- `FOUNDATION_HANDOFF.md` — foundation repair handoff; verify its status against files before acting.
- `OPENCODE_INTEGRATION.md` — historical integration note. The leaked key was redacted in the working tree on 2026-12-14; it remains in Git history and must be rotated. Pointers in that file are historical.
- `PROJECT_REGISTRY.md` — historical project registry. `tools/project_autodiscovery.py` can rewrite it; that tool is legacy and not part of the current view-only workflow.
- `CURRENT_STATE_v2.md`, `ACTIVE_PROJECT_v2.md`, `DECISIONS_v2.md`, `LESSONS_v2.md`, `SESSION_LOG_v2.md`, `BOOTSTRAP_v2.md` — historical reference.
- `STAGING_INTENT.md` — historical intent and research. Large; not permission to replay migrations.
- `SESSION_*.md` — dated session records. Some are working-tree notes that are not committed; Git status is authoritative for committed versus uncommitted state. Preserve them; do not move or rewrite records without an explicit decision.

## Adding a record

Write a dated `SESSION_YYYY-MM-DD_<TOPIC>.md` with task/scope, outcome, evidence, remaining uncertainty, and next action. Keep raw history; create short derived views instead of truncating sources.

## Pipeline

- Continuity view: `python tools/continuity_bootstrap_v2.py` (bounded, read-only; `--write` saves only the derived view).
- Action journal: `tools/opencode_memory_hooks.mjs`, `tools/memory_hook_core.mjs`, and `tools/task_checkpoint.mjs`. Inspect uncertainty with `node tools/agent_bootstrap.mjs` or the opencode `memory_status` tool; do not bypass or hand-edit journal state.
- Size reports: `tools/character_limiter.py` and `tools/memory_compactor.py` are compatibility reporters. They must never be used to truncate records.
- Vault checks: `python tools/verify_vault.py` operates on the separate Obsidian vault, not this repository.
