# Full Layout, Schema & Git Hygiene Optimization — 2026-12-14

**Date:** 2026-12-14
**Status:** Complete — edits applied, verified, and committed
**Scope:** Execute follow-up layout, schema, tooling, and Git hygiene improvements across `Amir_OS` and `Amir's Obsidian Vault` (no TARS application/runtime code modified; Windows Task Scheduler tasks left untouched pending explicit user confirmation).

## Outcome

### 1. `Amir_OS` Layout, Tooling & Hygiene
- Added `.gitattributes` (`* text=auto eol=lf`; `.ps1`/`.bat`/`.cmd` CRLF; binaries marked `binary`) to prevent cross-platform line-ending drift.
- Subfoldered `memory/` into `memory/sessions/` (22 dated `SESSION_*.md` records + this record) and `memory/archive/` (11 historical `*_v2.md`, `STAGING_INTENT.md`, `PROJECT_REGISTRY.md`, `OPENCODE_INTEGRATION.md`, `HEAD.md`), and removed the redundant duplicate `memory/ACTIVE_PROJECT_v2.md` (retaining `projects/ACTIVE_PROJECT_v2.md`).
- Fixed `\t`/`\r`/`\a`/`\b` escape corruptions in `memory/archive/SESSION_LOG_v2.md` and `memory/archive/STAGING_INTENT.md`.
- Archived superseded root docs (`AGENT_RULES.md`, `BOOT_PRECEDENCE.md`, `Boot.md`, `VAULT_OPTIMIZATION_PLAN.md`) into `docs/archive/`.
- Converted `goals/GOALS.md` and `ideas/IDEAS.md` into concise Obsidian Vault pointers matching `learning/LEARNING.md`.
- Updated `manifest.json`, `MEMORY_PROTOCOL.md`, `memory/README.md`, `README.md`, `skills/tars-architecture/SKILL.md`, `docs/HOMELAB_QUICK_REFERENCE.md`, `tools/continuity_bootstrap_v2.py`, `tools/health_check.py`, `tools/character_limiter.py`, and `tools/test_memory_safety.py`.
- Updated `projects/my-agent/src/myagent/os_auditor.py` (`continuity_state` check verifying `HEAD.md` + `PROJECT_STATE.json` agreement and session count instead of flagging immutable historical `memory/` files as stale) and `projects/my-agent/src/myagent/config.py` (`BOOT_SUMMARIES` paths).
- Untracked 18 previously committed `__pycache__/*.pyc` artifacts (`git rm --cached`) covered by `.gitignore`.
- Grouped and committed pre-existing homelab docs, `deploy/homeassistant/` + `tools/sync_obsidian_study_calendar.mjs`, `memory/` restructuring, and audit/tooling updates.

### 2. Obsidian Vault Schema, Archive & Reference Alignment
- Committed and pushed `f6969be` to `amir-obsidian-vault.git` (`32 files changed`, 0 secret hits, `Local Credentials.local.md` verified gitignored):
  - Added `.gitattributes`.
  - Aligned `08 Templates/Weekly Review.md` and `08 Templates/Life Dashboard.md` with `Daily Note.md` (`study_minutes`, `flashcards_done`, `exercise`, `mood`, `energy` + optional fields) and case-insensitive `lower(status) = "active"` (`Project.md` uses capitalized `Ideas`/`Active`).
  - Archived duplicate templates (`Daily Note Template.md`, `Weekly Review Template.md`) and legacy prototypes (`Study Mode Widget.md`, `Task Tracker Widget.md`, `Trackers/Activity.md`) to `99 Archive/` and updated all references.
  - Updated `03 Homelab/Network & Topology/Homelab Network Topology.md` TARS IP (`192.168.0.104` / `tars.local`) and replaced stale unverified §3a hardware text with a pointer to `Amir_OS/docs/home-lab-network.md` §3a and `[[Hardware Inventory]]`.
  - Standardized `AI & Agent System/02 Workflows/` and `03 Memory & History/` pointers and updated `08 Templates/Plugin Setup Guide.md`.

## Evidence

- `python tools/verify_vault.py "C:/Users/Admin/Documents/Amir's Obsidian Vault"`: `170 note names; 663 wikilinks checked (12 template expressions skipped); 0 error(s).`
- `python tools/health_check.py`: PASS (4 skills, 8 workflows, 4 configs, 14 tools verified; `HEAD agreement and context budget: True`).
- `python tools/test_memory_safety.py`: 8/8 OK.
- `node --test tools/test_task_checkpoint.mjs tools/test_memory_hooks.mjs`: 14/14 pass.
- `myagent.os_auditor._check_memory()`: `pass` (`HEAD.md agrees with PROJECT_STATE.json (Phase 10.3.1)`).

## Follow-up (2026-12-14 — Push & Boot Task Cleanup)

- **Pushed `Amir_OS` (`master`):** `27db65d..c2f711f` pushed cleanly to `origin/master` (0 secret hits across `origin/master..HEAD`).
- **Removed Windows Task Scheduler boot tasks:** Unregistered `\Amir OS\Boot Terminal Chooser`, `\Amir OS\Start OmniRoute`, and `\OmniRoute`, and removed the empty `\Amir OS` Task Scheduler folder (`Get-ScheduledTask` confirmed `Remaining matching tasks: NONE`). User config files under `C:\Users\Admin\.omniroute\` were left untouched on disk.
- **Archived boot-menu cluster:** Moved `boot_terminal_chooser.ps1`, `register_boot_tasks.ps1`, `start_omni.ps1`, `BOOT_SETUP_GUIDE.md`, and `BOOT_MENU_PREVIEW.md` from `tools/` to `docs/archive/boot-menu/` (`8e7597a`), updated `tools/README.md`, and committed the documentation/session follow-up.

## Uncertainty & Next Action

- OpenCode session `ses_d8a908c89ffeSewaX53m885myf` had 13 `returned-unverified` `bash`-only calls from `2026-12-14T19:47:52Z`–`19:50:47Z` (11 exit 0, 2 exit 1; no `edit`/`write` calls), acknowledged via `MemoryJournal.complete` with this record after verifying working-tree state.
- **Next:** None required for the audit/cleanup baseline; verify live services/Pi runtime separately when next working on TARS or homelab nodes.
