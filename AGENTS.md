# Amir OS agent contract

Follow `START_HERE.md` once for shared defaults and routing.

## Repository work

Use the startup bootstrap and inspect relevant changes before source/state claims. Read `MEMORY_PROTOCOL.md` when changing continuity tools or records.

For TARS, read `HEAD.md`, `projects/tars-face/AGENTS.md`, and the relevant architecture/current-state documents. Verify the Pi separately before runtime claims.

## Authority

- `PROJECT_STATE.json` records the declared software checkpoint and separate acceptance gates.
- `HEAD.md` is navigation and interpretation, not live deployment proof.
- Git verifies committed source and immutable release tags; production checks verify deployed runtime.
- Historical `memory/*_v2.md`, old boot files, and copied vault references are context only.
- Obsidian owns personal learning evidence; do not automatically copy private notes or credentials into Git.
- When creating technical or study notes in the Obsidian vault, always include standard frontmatter (`date`, `study_minutes: 0`) and the reminder callout so Amir's activity tracking remains seamless.

## Working safely

Preserve user changes. Stage explicit paths only. Never stage scratch/debug HTML or use `git add .` without exact authorization. Do not delete unknown files.

Do not modify TARS application/runtime code during documentation, governance, or memory-tool repair. Phase 10.3.1 software work does not prove Phase 9.4 display/touch/reliability acceptance. Do not call an untagged branch a release.

Before committing: `node tools/check_staged_files.mjs` and `git diff --cached --check`. Run tests proportionate to the changed behavior.

## Operational checks

- Confirm the execution host and shell before commands. On this Windows client use PowerShell syntax; Linux commands and `/mnt/...` paths belong inside SSH to the relevant host.
- Identify the exact affected record/service before mutation; never pick the first database row or guess an ID. Back up persistent configuration before direct edits; use a transaction for related database changes.
- Verify at the affected layer (e.g. the authenticated widget request). Keep credentials out of responses and continuity notes.

## Continuity

For multi-step mutations follow `docs/INTERRUPTION_RECOVERY.md`: `node tools/task_checkpoint.mjs` with current revision, `begin`, `prepare` before each consequential action (including memory writes), `resolve` after inspection, then `close`. On interruption, bootstrap and verify uncertain steps before retrying.

Record task, outcome, evidence, uncertainty, and next action. Preserve raw history. Generate a bounded briefing with `python tools/continuity_bootstrap_v2.py`; add `--write` only to save the derived view. Never truncate source records to meet context budgets.
