# Amir OS Version

> **Scope note:** This file records the Amir OS platform version. TARS runtime releases are tracked by `tars-v*` Git tags and summarized in `HEAD.md` and `RELEASE_STATE.md`. Do not use this file alone to determine the current TARS production version.

## Current Version
**v0.9.0**

---

## Status
**v0.9.0 Continuity & Governance Platform**

Current capabilities (see `START_HERE.md`, `MEMORY_PROTOCOL.md`, and `tools/README.md`):
- Task-scoped routing via `START_HERE.md` and `identity/COLLABORATION.md`
- Live Git/checkpoint bootstrap via `tools/agent_bootstrap.mjs` and environment probe via `tools/agent_preflight.mjs`
- Non-destructive continuity view compiler via `tools/continuity_bootstrap_v2.py`
- Repository, manifest, and state-agreement audit via `tools/health_check.py` (with `tools/auto_heal.py` kept as a diagnostic-only wrapper)
- Atomic local interruption recovery journal (`.amir-state/tasks/`) via `tools/task_checkpoint.mjs` and OpenCode hooks via `tools/opencode_memory_hooks.mjs`
- Obsidian vault link/template validator via `tools/verify_vault.py`

> **Historical note:** Earlier v0.9.0 drafts referenced automatic memory compaction, `project_autodiscovery.py`, `STAGING_INTENT.md` as an active WAL, and hardcoded slash commands. Those behaviors are superseded by `MEMORY_PROTOCOL.md` and `AGENT_RULES.md` (slash-command names like `/plan`, `/learn`, `/grill-me` are client conventions, not repo-installed engines).

---

## Mission
Create a portable AI operating environment that preserves continuity across AI models, sessions, projects, time, and devices.

---

## Historical Releases
For historical milestone details (v0.1.0 – v0.8.0), see: [docs/CHANGELOG.md](file:///C:/Users/Admin/Documents/Amir_OS/docs/CHANGELOG.md)

---

**Last Updated:** 2026-12-14
