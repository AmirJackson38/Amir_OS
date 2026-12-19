# 2026-12-18 ThinkPad startup cleanup

## Task/scope
User-reported ThinkPad slowness this morning and an earlier pixelated-screen incident (followed by restart). Diagnose and disable unneeded startup apps; keep Lively installed but paused while working.

## Findings (evidence)
- Memory pressure: 5.9 GB RAM, ~0.6 GB free, 10.3/18.4 GB committed at diagnosis.
- Defender (MsMpEng) 38% CPU and EventLog svchost 23% at first sample; both settled later (~2-10% total CPU).
- Event log: Kernel-Power 41 at 2026-12-18 10:55 (unclean shutdown); no display TDR (4101) or WHEA events in 7 days; no minidump/MEMORY.DMP.
- GPU: AMD Radeon Vega 8, driver 31.0.21024.5005 dated 2023-09-04 (old).
- SSD: WDC PC SN520, Healthy, ~55 GB free.
- Startup offenders: Somiibo, Restart Manager, BingSvc, Adobe Acrobat Synchronizer, Edge autolaunch, Teams, Chrome autolaunch, Lively, AdGuard, Rainmeter.

## Outcome
- Backed up HKCU Run branch to `C:\Users\Admin\Documents\startup-run-backup-2026-12-18.reg`.
- Removed Run entries: Somiibo, Restart Manager, BingSvc, Adobe sync, Edge autolaunch, Teams, Chrome autolaunch. Kept: Lively, AdGuard, Rainmeter, system entries.
- Stopped running instances (Lively paused, Restart Manager, background Chrome, ms-teams, BingSvc). Free RAM 0.99 → 1.43 GB.

## Uncertainty
- Pixelation cause unconfirmed: no driver-timeout or hardware-error events. Working theory: GPU driver hang under shared-memory pressure (accepted by user). Old 2023 AMD driver and possible RAM fault remain candidates.
- Defender + Malwarebytes both running real-time; not changed (security software, needs explicit user decision).

## Next action
- Update AMD driver via Lenovo Vantage; if pixelation recurs, log time, check event 4101, and consider MemTest86.
- Decide on single real-time AV (Disable Malwarebytes RT or Defender RT).
- Re-enable individual startup entries by importing the .reg backup if needed.
