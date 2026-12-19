# iMac SSH access and REAPER media audit

Date: 2026-12-18 (local session date; generated report timestamps are UTC 2026-12-19)
Status: Read-only assessment complete. SSH works manually; persistence, backup verification and OS upgrade are owner-gated.

## Task

Establish usable SSH access to Amir's iMac within safe limits, make it reboot-persistent if possible without owner admin entry, audit REAPER media risks read-only, and document backup, cleanup and OS-upgrade constraints.

## Outcome

- **SSH access:** `ssh imac` reaches `owner@10.0.0.190` (`Amirs-iMac.local`, Apple `iMac13,1`, Intel Core i5-3330S @ 2.70 GHz, 8 GB RAM, Mac OS X `10.15.7` Catalina build `19H2026`). The ThinkPad key is authorized.
- **Persistence unresolved:** Latest read-only check shows parent `/usr/sbin/sshd` PID `15311` (PPID 1), outside launchd. `launchctl print system/com.openssh.sshd` is absent, and `/System/Library/LaunchDaemons/ssh.plist` reports `Disabled = true`. Manual SSH will not survive a reboot.
- **Source inventory:** `/Users/owner/Documents/REAPER Media` contains 30,269 files / 61.24 GiB, including 693 primary `.RPP`, 2,347 `.rpp-bak`, and supporting media. All project files parsed with zero parse errors and zero bad headers.
- **Missing references:** 15,216 `FILE` occurrences and 6,321 unique per-project references resolve to 6,094 distinct paths: 5,677 present and 417 missing. Missing paths account for 440 project memberships across 189 projects.
- **Candidate limits:** 83 missing paths have at least one unverified basename lead (86 candidate observations); 334 have none. Only one path has a candidate sharing two trailing path components, and it is still unverified. Candidates are not proof of recording identity.
- **Priority bands:** P1 at least five missing refs, no candidate for most: 14 projects / 156 memberships, 153 without candidate. P2 one to four uncovered missing refs: 146 projects / 248 memberships, 199 without candidate. P3 all missing paths have basename leads: 29 projects / 36 paths. P4 all paths resolve at scan time: 504 projects.
- **Backup exposure:** Only 611/693 primary projects have the exact root `<project>.RPP-bak` counterpart. Backups are split among root `.rpp-bak` 611 (55.9 MiB), `Backups/` 1,338 (251.5 MiB), and `Auto-Save/` including nested content 398 (89.4 MiB). Of the 504 projects in P4, six expose zero primary `FILE` references; they still need separate inspection.
- **Preservation context:** 9,005 primary-unreferenced audio files total 32.07 GiB; 68 of those are referenced by backups. All 11 base ZIP archives (299.2 MiB) passed a prior CRC audit but have no primary/backup reference and may contain missing stems. The selected `Untitled` media contains 197 files / 63.61 GiB; overlapping Ranch basenames do not prove duplicates. ReaPeaks is regenerable cache data and not a loss priority.
- **Backup/OS constraints:** As previously checked, the OS and music data depend on one external Portable SSD T5; no DAS or Time Machine destination was verified. The 1 TB Internal HD is failing. Root/Data at the latest check was 233 GiB total with 16 GiB available (Data 199 GiB used, 93%). Do not force a Sequoia+ upgrade until a verified backup/restore, OpenCore/Metal/8 GB RAM compatibility, REAPER/plugin compatibility and license recovery are established.

## Evidence

- Latest read-only SSH probe: `hostname`, `whoami`, `sw_vers`, `sysctl -n hw.model machdep.cpu.brand_string hw.memsize`, `ps -axo pid,ppid,user,command`, `launchctl print system/com.openssh.sshd`, `PlistBuddy` read of `Disabled`, and `df -h / /System/Volumes/Data`.
- Detailed local package (Git-ignored): `C:\Users\Admin\Documents\Amir_OS\.amir-state\assessments\imac-media-2026-12-18\` with `README.md`, `summary.json`, `inventory.json.gz`, `project-report.csv`, `resource-report.csv`, `missing-candidates.csv`, `unreferenced-audio-report.csv`, `archives.csv` and `untitled-media.csv`.
- Inventory SHA-256: `bc84b43aa7007ac89da81908a696efb9fb4f97dbc2073a65a85accc681cb070c`. All report hashes and row counts were read back; summary/report counts reconcile. Raw reports remain local because they contain private project and media names.
- Prior read-only work in this assessment verified archive CRC, ReaPeaks, selected Untitled media, backup refs, Trash and Time Machine observations; none of those checks modified source files.
- Dated public summary: [docs/IMAC_SSH_AND_MEDIA_AUDIT_2026-12-18.md](../../docs/IMAC_SSH_AND_MEDIA_AUDIT_2026-12-18.md). Network inventory updated at [docs/home-lab-network.md](../../docs/home-lab-network.md).

## Publication

- **Amir_OS audit commit:** `83bf759e89b4e65141a5f0ce492edc174e71f9b6` (`docs(homelab): record iMac SSH access and REAPER media audit`) contains only the new audit document, iMac-only hunks of `docs/home-lab-network.md`, and this dated session record. `git push origin master` updated `bc27ea1..83bf759`. `check_staged_files.mjs`, `git diff --cached --check` and credential-pattern checks passed; the unrelated Spectre hunk remained unstaged.
- **Vault review and commit:** `7740c4278c00479d184bafb27c458eb94df80d8c` (`docs(vault): add studio template guides and update agent governance`) publishes four reviewed study notes and the pending agent-governance revision. The AJ GOLD Studio note lacked the vault-required activity reminder; added the standard `[!reminder]` callout and verified frontmatter, `study_minutes: 0` and callout across all four notes. Credential-pattern checks found nothing; `git push origin master` updated `b187b1b..7740c42` and the vault then tracked clean against `origin/master`.
- **Preserved unrelated work:** `AGENT_ENTRYPOINTS.md`, `START_HERE.md`, the remaining HP Spectre hunk in `docs/home-lab-network.md`, and other untracked iMac OS session records were not staged or included in the iMac audit commit. No remote iMac configuration or source media was changed during publication.
- **Record publication:** `9c9f884f9870da92c729df4e0ae700f0c252fd12` (`docs(memory): record iMac audit publication`) adds this Publication section as a separate commit; `git push origin master` updated `83bf759..9c9f884`. Local `HEAD` and `origin/master` matched after the push, with only the pre-existing unrelated dirty work remaining.
- **Checkpoint outcome:** `imac-persist-assessment` closed at revision 18 after resolving the final record publication as verified. SSH launchd persistence, DAS copy, media cleanup/relinking and the OS upgrade remain owner-gated next actions, not completed work.

## Uncertainty

- Presence and counts reflect reachable filesystem state at scan time. Audio content, project playback, plugin chains, archive contents and actual backup restores were not tested.
- Zero parse errors confirm structural text extraction, not that REAPER projects open or render. Six zero-reference projects are not proven empty or disposable.
- Basename and suffix candidates are leads only. No missing file was copied, relinked or deleted.
- `~/.ssh/config` on the ThinkPad contains a separate sensitive comment; it was not modified or copied into any record.
- The iMac's Remote Login sharing UI previously failed with an admin-framework `-1` error. Working manual `sshd` does not prove launchd login or reboot persistence.

## Next action

1. **Owner, iMac local Terminal:** identify the actual manual `/usr/sbin/sshd` parent listening on 22, verify the PID, then stop that parent and load the service: `sudo kill <verified-manual-sshd-pid>` followed by `sudo launchctl load -w /System/Library/LaunchDaemons/ssh.plist`. Rollback if SSH drops: `sudo /usr/sbin/sshd`. Do not run remote guesses or blindly reuse PID `15311`.
2. From the ThinkPad verify `ssh -o BatchMode=yes -o ConnectTimeout=10 imac 'hostname; whoami'` returns `Amirs-iMac.local` and `owner`; inspect launchd and `ps`; confirm after a planned reboot when appropriate. Full steps are in the audit link above.
3. Attach and identify the DAS; establish and verify a second copy of the entire source-media base, root loose audio, backups and outside-referenced media before cleanup or relink. Then review P1/P2 projects and archives, audition candidates, and defer ReaPeaks cleanup and forced OS upgrade.
