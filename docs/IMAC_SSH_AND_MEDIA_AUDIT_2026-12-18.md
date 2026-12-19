# iMac SSH and REAPER media audit (2026-12-18)

Status: Read-only assessment complete. SSH is usable manually; persistence, backup verification and any OS upgrade require owner action.

## Host and SSH

| Field | Observed |
| :--- | :--- |
| Host | `Amirs-iMac.local` / `10.0.0.190`; config alias `imac` on the Admin ThinkPad |
| Hardware | Apple `iMac13,1`; Intel Core i5-3330S @ 2.70 GHz; 8 GB RAM (`8589934592` bytes) |
| OS and user | Mac OS X `10.15.7` Catalina (build `19H2026`); macOS user `owner` |
| Access | Port 22 reachable only while `/usr/sbin/sshd` runs manually; latest read-only check showed parent PID `15311`, started outside launchd |

`ssh imac` works with the ThinkPad key already authorized for `owner`. The Remote Login sharing toggle previously failed with an admin-framework `-1` error. `com.openssh.sshd` is absent from `launchctl print system`, and `/System/Library/LaunchDaemons/ssh.plist` still has `Disabled = true`. Manual `sshd` will not survive a reboot.

### Owner action to make SSH persistent

Run in the iMac's own Terminal, not through a remote administrator command. Verify the actual process before changing it; PID `15311` is historical.

1. Identify the manually launched parent `/usr/sbin/sshd` that is listening on port 22: `ps -axo pid,ppid,user,command | grep '[s]shd'`. Do not stop an unrelated process or a child session.
2. Stop that manual parent, then load the Apple service and clear its disabled override: `sudo kill <verified-manual-sshd-pid>` followed by `sudo launchctl load -w /System/Library/LaunchDaemons/ssh.plist`.
3. Verify the service is present and listening: `sudo launchctl print system/com.openssh.sshd | grep -E 'state =|path ='` and repeat the `ps` check. From the ThinkPad, confirm `ssh -o BatchMode=yes -o ConnectTimeout=10 imac 'hostname; whoami'` returns `Amirs-iMac.local` and `owner`.
4. Recheck after the next planned reboot. Do not reboot solely for this change unless the owner is ready to recover locally.

If remote access drops before verification, use the local Terminal to restore access with `sudo /usr/sbin/sshd`. Do not alter firewall or sharing settings remotely as a blind retry.

## Source-media inventory

Root observed from SSH: `/Users/owner/Documents/REAPER Media` on the iMac.

- The scan found **30,269 files / 61.24 GiB**: 693 primary `.RPP`, 2,347 `.rpp-bak`, and related media.
- It parsed all primary and backup projects with **zero parse errors and zero bad headers**. This proves text extraction, not successful project opening, playback or plugin resolution.
- Primary projects contain 15,216 `FILE` occurrences and 6,321 unique per-project references resolving to 6,094 distinct paths: **5,677 present and 417 missing**.
- Missing paths affect **440 project memberships across 189 projects**. Of the 417 paths, 334 have no basename candidate on scanned roots and 83 have at least one unverified candidate. Only one has a candidate sharing at least two trailing path components.

### Priority bands

| Band | Projects | Missing memberships | Uncovered memberships | Meaning |
| :--- | ---: | ---: | ---: | :--- |
| P1 unresolved loss, five or more missing | 14 | 156 | 153 | Review archive and backup copies first; do not relink in place |
| P2 unresolved, one to four missing | 146 | 248 | 199 | Review missing references before cleanup |
| P3 candidate leads only | 29 | 36 | 0 | Every missing path has a basename lead; identity is not proven |
| P4 all references resolve | 504 | 0 | 0 | No missing reference observed at scan time |

Six projects expose no primary `FILE` references. That is not evidence they are empty or disposable.

### Backup and preservation exposure

- Only **611 of 693** primary projects have the expected exact-name `<project>.RPP-bak` beside them. Backups split across root `.rpp-bak` 611 (55.9 MiB), `Backups/` 1,338 (251.5 MiB), and `Auto-Save/` including nested content 398 (89.4 MiB).
- **9,005 primary-unreferenced audio files / 32.07 GiB** are not cleanup candidates. Sixty-eight are referenced by backup projects and the rest are unconfirmed loose project context.
- All 11 base ZIP archives (299.2 MiB) passed a prior CRC audit but have zero primary or backup project references. They remain preservation candidates because they may contain missing stems.
- The selected `Untitled` media contains 197 files / 63.61 GiB. The two large Ranch folders have 91 overlapping basenames but zero equal-size pairs; name or size alone does not prove duplicates.
- ReaPeaks is regenerable cache data. The scan found 13,001 cache files; underlying audio was missing for 49 of them. Cache cleanup does not resolve missing primary media and is deferred.
- The latest documented storage check had all OS and source media dependent on the external `Portable SSD T5`; the DAS was not attached or verified. Time Machine had no verified destination or snapshots. `/Volumes/Internal HD` is a failing disk and not a backup target. Free space on the 233 GiB data volume was about 16 GiB.

## Safety boundary and next order

1. Attach and identify the DAS, then establish and verify a second copy that includes primary projects, backups, the `Media/` tree, loose root audio, archives and media outside the base. Do not delete or relink in place before that copy exists.
2. Work the P1 and P2 queues after recovery. Compare candidate audio by project context, listen, and verify content or checksums before considering any relink. Basename or path-suffix similarity is only a lead.
3. Preserve unreferenced audio and archives until a complete backup and project review are done. Defer ReaPeaks cleanup.
4. Defer a forced Sequoia or later upgrade until the backup/restore path, OpenCore/Metal compatibility with 8 GB RAM, REAPER/plugin compatibility and plugin license recovery are established. Preserve the existing Sequoia/Sonoma installers.

## Evidence and local reports

Read-only scan and report derivation completed 2026-12-18 local time; timestamps inside the generated reports use UTC (`2026-12-19T04:10:03Z` scan, `2026-12-19T04:16:02Z` reports). The inventory SHA-256 is `bc84b43aa7007ac89da81908a696efb9fb4f97dbc2073a65a85accc681cb070c`.

The detailed assessment package is local and Git-ignored at `C:\Users\Admin\Documents\Amir_OS\.amir-state\assessments\imac-media-2026-12-18\`. It contains `README.md`, `summary.json`, `inventory.json.gz`, `project-report.csv`, `resource-report.csv`, `missing-candidates.csv`, `unreferenced-audio-report.csv`, `archives.csv` and `untitled-media.csv`. All counts above were reconciled against `summary.json`; `README.md` includes the priority queue and selected project details. The reports were not committed because they contain private project and media names.

No project, source media, remote configuration, archive or backup was modified, extracted, deleted or relinked during this assessment.

Related records: [home-lab network inventory](home-lab-network.md) and [dated session memory](../memory/sessions/SESSION_2026-12-18_IMAC_SSH.md).
