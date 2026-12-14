# TARS roadmap reconciliation

Reviewed: 2026-10-01; release/deployment facts rechecked 2026-10-06. Declared workstream: PROJECT_STATE.json. Navigation: HEAD.md.

## Current software checkpoint: Phase 10.3.1

The Observatory extraction candidate is implemented in local source with shadow wiring, disabled by default. The legacy observatory still owns UI output.

Next gate: review the relevant diff, run candidate shadow mode, inspect live comparisons, and preserve rollback before any diagnostic cutover. Do not enable canonical mode or move runtime authority as part of a documentation repair.

## Independent hardware gate: Phase 9.4

Earlier physical acceptance remains open: display detection, touch mapping, cold visual startup, and hardware reliability. Kiosk service verification is recorded historically. Revalidate hardware directly before declaring acceptance.

Software progress into Phase 10 does not erase this gate and does not mean the whole project must be described as Phase 9.4.

## Release and deployment

Declared release state (rechecked 2026-10-06): candidate baseline `tars-v10.3.1` at `6de1858`; deployed runtime `tars-v10.2.1` at `ad3f6f5`. On the 2026-10-06 check the Pi checkout, container, and `/health` provenance agreed at `ad3f6f5`. See `RELEASE_STATE.md` and `docs/FOUNDATION_RUNTIME_CHECK_2026-10-06.md`.

## Later proposals

Release hardening, further extraction, cognition, new activities, and sensors require their own scoped objectives and evidence. Old phase-numbered plans are historical context, not an instruction to implement everything in order.
