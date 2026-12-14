# Memory index

Non-authoritative map. `MEMORY_PROTOCOL.md` governs ownership and authority. Files here are records and historical context, not automatic load candidates.

## Layout

- `FOUNDATION_HANDOFF.md` — foundation repair handoff; verify its status against files before acting.
- `sessions/SESSION_*.md` — dated session records. Preserve them; do not rewrite records without an explicit decision.
- `archive/` — historical `*_v2.md` snapshots (`CURRENT_STATE_v2.md`, `DECISIONS_v2.md`, `LESSONS_v2.md`, `SESSION_LOG_v2.md`, `BOOTSTRAP_v2.md`, `ARCHITECTURE_AUDIT_v2.md`), `SESSION_LOG_ARCHIVE.md`, `PROJECT_REGISTRY.md`, `OPENCODE_INTEGRATION.md`, `HEAD.md`, and `STAGING_INTENT.md`. (`projects/ACTIVE_PROJECT_v2.md` is the retained historical active-project record.)

## Adding a record

Write a dated `memory/sessions/SESSION_YYYY-MM-DD_<TOPIC>.md` with task/scope, outcome, evidence, remaining uncertainty, and next action. Keep raw history; create short derived views instead of truncating sources.

## Pipeline

- Continuity view: `python tools/continuity_bootstrap_v2.py` (bounded, read-only; `--write` saves only the derived view).
- Action journal: `tools/opencode_memory_hooks.mjs`, `tools/memory_hook_core.mjs`, and `tools/task_checkpoint.mjs`. Inspect uncertainty with `node tools/agent_bootstrap.mjs` or the opencode `memory_status` tool; do not bypass or hand-edit journal state.
- Size reports: `tools/character_limiter.py` and `tools/memory_compactor.py` are compatibility reporters. They must never be used to truncate records.
- Vault checks: `python tools/verify_vault.py` operates on the separate Obsidian vault, not this repository.
