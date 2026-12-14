# Truth-layer contradiction sweep 2026-12-14

**Date:** 2026-12-14
**Status:** Complete — edits applied and verified; not committed
**Scope:** Repair stale/contradictory state served by the bootstrap, redact a leaked credential in the working tree, and make hardware specs and client wiring discoverable. No TARS source, runtime, or hardware changes.

## Outcome

- `HEAD.md` "Next Objective" no longer claims `tars-v9.3.2` is the current baseline; it now matches the file's own state section (`tars-v10.3.1` candidate at `6de1858`, `tars-v10.2.1` deployed at `ad3f6f5`) and points to `RELEASE_STATE.md`.
- `ROADMAP_RECONCILIATION.md` release paragraph replaced its stale "Latest release remains tars-v9.3.2" line with the declared 2026-10-06 state and the dated runtime check; review header notes the recheck.
- `KNOWN_ISSUES.md` review header updated; added a bullet recording that TARS Pi RAM is contradictory across records (4GB vs 8GB vs `4GB/8GB`) and must be checked on `tars.local`.
- `memory/OPENCODE_INTEGRATION.md` marked historical; leaked `sk-kimi-…` API key and chat id redacted in the working tree; stale tip pointers (`memory/CURRENT_STATE.md`, `memory/SESSION_LOG.md`) replaced with the current entrypoint and `agent_bootstrap`.
- `START_HERE.md` adds a client-conflict rule resolving to documented ownership, and a route row for machine/hardware specs (`docs/home-lab-network.md` §3a → `docs/HOMELAB_QUICK_REFERENCE.md`).
- `AGENT_ENTRYPOINTS.md` documents the actual wiring: opencode injects `START_HERE.md` via `instructions` and auto-loads the repo `AGENTS.md`; other clients need the shared pointer or explicit instruction.

## Evidence

- `node tools/test_memory_hooks.mjs`: 9/9 pass.
- `node tools/test_task_checkpoint.mjs`: 5/5 pass.
- `python tools/test_memory_safety.py`: 7 tests OK.
- `python tools/health_check.py`: repository checks PASS; declared phase Phase 10.3.1; `HEAD agreement: True`; dirty tree expected.
- `node tools/agent_bootstrap.mjs --route general`: HEAD `132a27a`; latest merged tag `tars-v10.3.1`; modified list includes exactly the six edited files.
- `git grep "sk-kimi"` in the working tree: no match. The key still exists in committed history (`HEAD:memory/OPENCODE_INTEGRATION.md`), so redaction does not undo exposure.
- `git diff --check` on the six files: clean (only CRLF notices).
- Remaining `9.3.2` strings are historical/examples only: `memory/BOOTSTRAP_v2.md`, `memory/STAGING_INTENT.md`, and the `VERSIONING_POLICY.md` example line.

## Uncertainty

- TARS Pi total RAM is still unresolved: records say 4GB (`projects/tars-face/docs/PI_NODE_AUDIT.md`, older `.102` audit), 8GB (`docs/SESSION_SUMMARY_2026-09-03.md`), or `4GB/8GB` (`docs/home-lab-network.md`). Verify with `free -h` on `tars.local` before resource claims.
- The leaked provider key must be rotated by the user; it remains retrievable from Git history.
- `docs/home-lab-network.md` and `docs/HOMELAB_QUICK_REFERENCE.md` were already modified before this task and were not edited here.
- No client enforces this contract unless it is wired to `START_HERE.md`, `AGENTS.md`, or the shared pointer.

## Next action

- Review and commit these six files when ready, staging explicit paths and running `node tools/check_staged_files.mjs` plus `git diff --cached --check`. Tier 2 (archive inert skills/workflows/manifest, README shrink, dead-tool retirement, memory index/archive) remains pending approval.
