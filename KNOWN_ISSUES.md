# TARS known issues and open verification

Reviewed: 2026-10-01; release/deployment facts rechecked 2026-10-06.

- **Manual candidate validation pending:** Phase 10.3.1 has source/test evidence but still needs the documented live shadow comparison gate before diagnostic cutover.
- **Hardware acceptance incomplete:** display, touch, cold visual startup, and reliability remain separate acceptance work.
- **Deployment differs from local source:** live Pi checked at ad3f6f5; local candidate checkpoint is later. This is a recorded difference, not automatically a fault.
- **Historical documentation may disagree:** old phase names, IP addresses, and boot summaries are not current authority. Use START_HERE.md, PROJECT_STATE.json, and dated runtime receipts.
- **TARS Pi RAM verified 2026-12-14:** `free -h` on `tars.local` reports 3.7 GiB total (4GB board), 2.2 GiB used, 1.5 GiB available. The 8GB claim in `docs/SESSION_SUMMARY_2026-09-03.md` (and the conflicting notes in `memory/BOOTSTRAP_v2.md`) is historical and superseded; do not repeat it.
- **Wiki references are not synchronized automatically:** check their source and review date before operational use.
- **Local recovery copy only:** the foundation repair preserves a local pre-change copy; off-device vault recovery has not been established by this task.

## Fixed in the foundation repair

Destructive character truncation is removed from the active memory maintenance commands. Briefings are generated separately; inferred memory candidates require review. Shared entrypoints no longer force TARS/history into every learning session. Regression tests live in tools/test_memory_safety.py.

Do not declare all systems healthy based on a repository syntax check. Runtime, hardware, recovery, and learner understanding each need their own evidence.
