# Tools index

Status for discovery. This index is not authority; `MEMORY_PROTOCOL.md` and `AGENTS.md` govern use. Run commands from the repository root. Every tool runs with the current user's permissions and none is a sandbox.

## Active / supported

| Tool | Role |
|---|---|
| `agent_bootstrap.mjs` | Read-only live Git state and declared project status. Does not prove the Pi or runtime. |
| `agent_preflight.mjs` | Read-only environment probe; optional SSH probe uses existing keys only. |
| `task_checkpoint.mjs` | Interruption journal for multi-step mutation work; see `docs/INTERRUPTION_RECOVERY.md`. |
| `opencode_memory_hooks.mjs`, `memory_hook_core.mjs` | Local action journal used by the opencode plugin. Do not bypass or hand-edit its state. |
| `test_memory_hooks.mjs` | Tests for hooks, receipts, and recovery behavior. |
| `test_task_checkpoint.mjs` | Tests for checkpoint transitions and failure handling. |
| `continuity_bootstrap_v2.py` | Bounded read-only continuity view; stdout by default. |
| `health_check.py` | Repository, manifest, and memory-size audit. Passing is not live health proof. |
| `check_staged_files.mjs` | Governance pre-commit guard for staged paths. |
| `test_memory_safety.py` | Regression tests for non-destructive memory maintenance. |
| `memory_io.py`, `memory_promoter.py` | Reviewed memory write/promotion utilities; must preserve source records. |
| `character_limiter.py`, `memory_compactor.py` | Compatibility size reporters; never truncate. |
| `auto_heal.py` | Diagnostic entrypoint only. |
| `verify_vault.py` | Obsidian vault checks; operates outside this repository. |
| `sync_obsidian_study_calendar.mjs` | Calendar sync helper; runs only when explicitly invoked. |
| `model_router.py`, `tars_intent_schema.json` | TARS-related helpers; not entrypoints for general work. |

## Legacy / unreferenced

Do not rely on these without inspecting them and the current task:

- `continuity_bootstrap.py` — v1 bootstrap, superseded by `continuity_bootstrap_v2.py`. Historical documents may still reference it.
- `project_autodiscovery.py` — legacy discovery that can rewrite `memory/PROJECT_REGISTRY.md`. The current workflow is view-only (see `AGENTS.md`); do not run it without explicit instruction. `health_check.py` still syntax-checks it.
- Windows boot-menu cluster (archived to `docs/archive/boot-menu/`): `boot_terminal_chooser.ps1`, `register_boot_tasks.ps1`, `start_omni.ps1`, `BOOT_SETUP_GUIDE.md`, `BOOT_MENU_PREVIEW.md` — legacy boot experiments (scheduled tasks unregistered 2026-12-14).
- Windows / TARS helpers remaining in `tools/`: `win_transparency.ps1`, `win_transparency.bat`, `transparency_state.txt`, `tars_llm_prompt.md` — standalone utilities, not general entrypoints.

`manifest.json` is a component index, not an instruction loader. Skills and workflows are optional portable documents; no client discovers them automatically from this repository.
