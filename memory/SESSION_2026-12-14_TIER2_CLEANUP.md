# Tier 2 truth cleanup 2026-12-14

**Date:** 2026-12-14
**Status:** Complete — docs/index edits applied and verified; not committed
**Scope:** Verify conflicting TARS Pi hardware, correct current records, make the manifest a truthful component index, rebuild the stale README, and add memory/tools indexes. No TARS source, runtime, or hardware changes.

## Outcome

- Live verification: `ssh admin@tars.local free -h` reports 3.7 GiB total (~4GB board), 2.2 GiB used, 1.5 GiB available, 2 GiB swap. `docs/home-lab-network.md:115` now records 4GB (3.7 GiB usable, verified 2026-12-14). `KNOWN_ISSUES.md` replaces the unresolved-RAM bullet with the verified fact and marks the 8GB claim in `docs/SESSION_SUMMARY_2026-09-03.md` and conflicting `memory/BOOTSTRAP_v2.md` notes as historical.
- `manifest.json` regenerated as a non-authoritative index: config priorities marked `legacy_pointer`/`shared_pointer`, optional-portable usage stated, the missing `memory/CONTEXT_PACKET.md` entry removed, and `project_autodiscovery` marked legacy (can rewrite `PROJECT_REGISTRY.md`; current workflow is view-only).
- `README.md` replaced stale boot/persona/tree content with current entrypoints, client wiring, authority, layout, checks, and verified machine facts. Prior content remains in Git history.
- Added `memory/README.md` (record/index conventions, pipeline, legacy warnings) and `tools/README.md` (active versus legacy/unreferenced tools, boot-menu caution, no sandbox claim).

## Evidence

- `free -h` over SSH exit 0; value captured above. It proves observed RAM at check time, not future state.
- `manifest.json` parses; 8 memory entries; no `context-packet`; config priorities `legacy_pointer` ×3 + `shared_pointer`.
- `python tools/health_check.py`: repository checks PASS; manifest PASS (4 skills, 8 workflows, 4 configs, 5 tools); declared Phase 10.3.1; HEAD agreement True; dirty tree expected.
- `node tools/test_memory_hooks.mjs` 9/9 pass; `node tools/test_task_checkpoint.mjs` 5/5 pass; `python tools/test_memory_safety.py` 7 tests OK.
- Readback/search showed the intended authority and legacy statements and no stale README markers.
- Task checkpoint `tier2-truth-cleanup` tracked each mutation (specs/known issue, indexes, record).

## Uncertainty

- Security, outside this pass: `docs/home-lab-network.md` and related homelab docs contain plaintext LAN device credentials in committed content. They were not redacted here because live homelab instructions depend on them; rotate/remove in a scoped security pass. The `sk-kimi` provider key remains in Git history and still requires rotation.
- Workstation and Pi facts above are point-in-time observations; recheck before resource claims.
- `docs/home-lab-network.md` and `docs/HOMELAB_QUICK_REFERENCE.md` carried pre-existing user edits; only the TARS Pi row was changed in the former and nothing in the latter.
- Skills/workflows remain optional portable documents; no client auto-discovers them. Wiring them would require verified client configuration, not a docs claim.

## Next action

- Review the working tree and commit the intended files when explicitly authorized. Optional Tier 3: scoped credential cleanup/rotation in committed homelab docs; verify whether any Windows boot-menu scheduled tasks point at the legacy scripts before archiving them.

## Final verification

- `task_checkpoint.mjs close` succeeded: `tier2-truth-cleanup` closed with both steps verified (revision 8).
- Post-close `agent_bootstrap.mjs --route general`: no active checkpoints; HEAD `132a27a`; latest merged tag `tars-v10.3.1`; working tree carries the intended edits plus pre-existing user work and untracked records.
- Health check PASS and all three test suites pass as recorded above; declarations still report Phase 10.3.1 with HEAD agreement True.
