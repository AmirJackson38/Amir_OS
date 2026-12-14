# Commit and credential sweep 2026-12-14

**Date:** 2026-12-14
**Status:** Complete — two commits made locally; Obsidian notes updated; rotation remains user-owned
**Scope:** User confirmed committing the reviewed continuity cleanup and cleaning exposed credentials. No TARS source/runtime or homelab service configuration was changed.

## Outcome

- Committed reviewed state as `ea1f499` (`docs(state): reconcile continuity records, indexes, and verified Pi specs`): 13 files — HEAD/roadmap/known-issues/entrypoints/README/manifest, memory and tools indexes, verified TARS Pi 4GB row, session records.
- Committed credential scrub as `4167ed8` (`security(docs): redact plaintext LAN credentials from current records`): replaced shared router/switch/Pi service and sudo passwords in `docs/home-lab-network.md`, `docs/SESSION_SUMMARY_2026-09-03.md`, and `memory/SESSION_2026-10-07.md` with a Vaultwarden pointer; corrected the historical TARS row to 4GB.
- Obsidian updated: `03 Homelab/Nodes & Hardware/TARS Production Pi 4.md` (4GB/3.7 GiB verified, `admin@` SSH), `03 Homelab/Homelab Hub.md` diagram (4GB), `03 Homelab/Nodes & Hardware/ThinkPad Workstation.md` (E15 Gen 1/Ryzen 5 3500U/8GB 5.89 usable/Vega 8/238GB), and the TARS SSH command in `Credentials & Access Matrix.md`.
- Staged-file guard and `git diff --cached --check` passed for both commits.

## Evidence

- `git log`: HEAD `4167ed8`, prior `ea1f499`, base `132a27a`.
- `git grep` for the previously exposed LAN password literals in the tracked tree: no matches (exit 1).
- `git grep -n "sk-kimi-"`: only the redaction description in the session record, not a key value.
- `python tools/health_check.py`: repository checks PASS; Phase 10.3.1; HEAD agreement True; dirty tree now only pre-existing/untracked user work.
- `node tools/test_memory_hooks.mjs`, `node tools/test_task_checkpoint.mjs`, `python tools/test_memory_safety.py`: all pass.
- Obsidian readback confirms the new verified lines and diagram/SSH edits; vault Git shows the four edited notes plus a pre-existing Daily Note modification.
- Live TARS RAM fact from earlier this session: `free -h` → 3.7 GiB total, ~1.5 GiB available, 2 GiB swap.

## Uncertainty

- Secrets remain in Git history before `4167ed8`; scrubbing current files does not undo exposure. History rewrite would be a separate destructive, force-push operation requiring explicit approval.
- The `sk-kimi` provider key was redacted in files but **not rotated**; only the user can rotate it at the provider. LAN/router/switch service passwords were redacted but **not rotated**; changing them requires coordinated service and client updates to avoid lockout.
- Obsidian `Credentials & Access Matrix.md` remains unredacted by its own "Unredacted by Directive" statement and includes live service/API credentials; the vault has a GitHub remote. It was not changed beyond the TARS SSH user. Decide whether to migrate values to Vaultwarden and scrub.
- Commits are local; no push was requested or performed. Vault edits are uncommitted locally and may sync via LiveSync.
- Some tracked docs before the sweep (`memory/BOOTSTRAP_v2.md`, `memory/STAGING_INTENT.md`) and untracked user records may still mention historical secret values or old 8GB claims; only the requested current records were corrected.

## Next action

1. Redaction-only policy confirmed by user on 2026-12-14: do **not** change passwords just because plaintext was removed from Git. Keep the redaction markers, keep live values in Vaultwarden, and rotate only if the user explicitly asks after real exposure.
2. Push approved by the user on 2026-12-14; the cleanup, redaction, and record commits are pushed to `origin/master`. Verify with bootstrap rather than assuming this paragraph.
3. Decide whether to scrub the Obsidian credentials/API-key note; do not push that vault note while it holds live credentials.

## Final verification (after record commit)

- Record committed as `49fc7c2`, then this final verification section as `d051c2f`; follow-up verification unchanged: health check PASS, all three test suites pass, tracked-tree secret grep empty, Obsidian readback confirmed, no active checkpoints.
- Automatic journal reviewed: one Obsidian SSH edit was marked prepared-outcome-unknown, and its readback confirmed the line changed. All other pending calls are the reviewed read/edit/test/commit operations recorded above.
- This revision adds the `d051c2f` reference and the user's redaction-only policy, and is committed with the approved push; post-push verification is recorded in the session journal and bootstrap output.
- Post-push check: after `git push origin master`, local HEAD and `origin/master` both resolve to `69063a0`, with 0/0 divergence. Only pre-existing untracked user files and this final record addendum remain outside the push; the addendum contains no credentials and can be committed at the next docs sync.

## Vault clutter cleanup (2026-12-14)

- Verified as redundant before deleting: `Home.md.backup` and `Home.md.widgets_backup` (older copies, no references), `00 Inbox/Untitled.md`, `Untitled 1.md`, `Untitled 2.md` (empty files; only placeholder string matches elsewhere), and legacy `Projects/Kanban Learning.md` + `Projects/Kanban Projects.md` (duplicates of `02 Projects/` versions; all vault links point to `02 Projects/`; legacy folder then empty).
- Removed those 7 files and the empty `Projects/` folder from `C:\Users\Admin\Documents\Amir's Obsidian Vault`. Kept `Home - Komorebi Archive.md` (linked from `Home.md`), templates, folder READMEs, and Trackers/Habit Days daily files (distinct content, intentional structure).
- Vault changes (these deletions plus the four earlier homelab note edits and a pre-existing `Daily Notes/2026-10-31.md` edit) remain uncommitted and not pushed to the vault's GitHub backup; the vault Git history still retains the removed files for recovery.

## Obsidian startup homepage (2026-12-14)

- Installed community plugin Homepage 4.6.0 (`homepage`) from its official GitHub release into `.obsidian/plugins/homepage`; verified SHA-256 for `main.js`, `manifest.json`, and `styles.css` against the release API before installing.
- Configured `Main Homepage` as `Home.md` with `openOnStartup: true` and `openMode: "Replace all open notes"`; added `homepage` to `.obsidian/community-plugins.json`.
- Verified by launching with a temporary CDP port after setting the saved workspace to `Start Here.md`: the app reported active `Home.md`, one markdown leaf (`Home.md`), zero graph leaves, and the plugin loaded. Closed the debug instance and restarted normally; saved workspace now contains only `Home` as the active tab. CDP/debug flag is off; temporary script removed.
- Obsidian auto-updated from 1.14.5 to 1.15.1 during the restart; Homepage 4.6.0 loads and works on 1.15.1.
- Vault config changes (plugin files, community-plugins.json, data.json) remain uncommitted/unpushed like the other vault edits.
