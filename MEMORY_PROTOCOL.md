# Memory and ownership

## One owner per kind of information

| Information | Owner | How to verify |
|---|---|---|
| Collaboration preferences | `identity/COLLABORATION.md` | Amir's current instructions |
| Personal goals, study attempts, reflections | Obsidian vault | Dated first-person records and evidence |
| Declared TARS workstream and acceptance gates | `PROJECT_STATE.json` | Code, tests, and acceptance records |
| Committed source and release history | Git commits and immutable release tags | Live Git commands |
| Deployed runtime | Pi service and deployment provenance | Timestamped live checks |
| Historical sessions and decisions | Original records | Source links and dates |
| Agent context packet | Generated view | Rebuild from the above; never treat as an independent authority |

`HEAD.md` is a navigation and interpretation page. It must agree with `PROJECT_STATE.json` about the software checkpoint. Software phase, hardware acceptance, release tag, and deployed build are separate facts.

## Safe context generation

`tools/continuity_bootstrap_v2.py` prints a short briefing by default. `--write` explicitly saves the generated view to `memory/CONTEXT_PACKET.md`. It never rewrites the original `BOOTSTRAP_v2.md`, discovers projects, or promotes claims.

`tools/character_limiter.py` and `tools/memory_compactor.py` are compatibility entrypoints for non-destructive size reporting. Historical records may exceed old budgets. Context budgets apply to generated views, not source records.

`tools/memory_promoter.py --check` proposes candidates. `--promote` and `--session-end` save candidates for review in `memory/REVIEW_QUEUE.md`; they do not assert that a keyword match is a verified lesson, decision, or completed milestone. Review candidates before updating the appropriate source.

Queue updates use atomic replacement and an exclusive writer lock. If a client crashes and leaves REVIEW_QUEUE.md.lock, inspect the recorded process and confirm no writer is active before removing that exact lock. Never automatically discard a lock or overwrite concurrent evidence. Token-pattern redaction is a convenience, not a complete secret scanner; do not supply secrets as learning or memory text.

Historical `projects/ACTIVE_PROJECT_v2.md` and `memory/archive/*_v2.md` are retained as historical records (the duplicate `memory/ACTIVE_PROJECT_v2.md` copy was removed). New tools must not write them as current project state.

## Handoff format

Local in-flight execution state is owned by `.amir-state/tasks/`, managed by `tools/task_checkpoint.mjs` with immutable revision snapshots, exclusive writer locks, and atomic publication. This ignored local journal is separate from versioned session evidence and does not automatically sync across machines. `tools/agent_bootstrap.mjs` surfaces active/uncertain work. See `docs/INTERRUPTION_RECOVERY.md`; the journal never executes or replays recorded actions.

Record: task, status, source/revision checked, outcome, evidence, remaining uncertainty, and next action. Resume only after checking current user intent and whether the proposed action already happened. A stale `In-Progress` marker is not an instruction to replay a deployment.

## Skill proposals

### Repeated verification methods

Run `node tools/lesson_suggestions.mjs --discover` for up to ten related pairs, or append a task ID to focus the scan. Checkpoint close shows up to three pairs for the completed task. This local scan does not write proposals or send data. It returns task and step references, which may themselves be sensitive.

The scan compares English words in planned verification steps across different closed tasks marked fully verified. It skips journal locks, incomplete records, common bookkeeping steps and some negative evidence phrases. Overlap is the percentage of distinct words shared across both filtered sets. It requires three shared words at 60% overlap or five at 35%. Similar vocabulary can hide different methods. Paraphrases can be missed.

Inspect the referenced steps and actual outcomes before drafting a proposal. Describe only the reusable method and use local evidence references. Never replay actions from a checkpoint.

To see which matches already have a proposal, run this read-only check from the checkout.

```sh
node tools/lesson_suggestions.mjs --discover-all | python tools/skill_review.py coverage -
```

Include both references in the same evidence field using `TASK_ID revision NUMBER step STEP_ID`. The report separates linked and unmatched pairs. A link indicates documentation only. Check the proposal status and evidence before acting. Other citation formats may appear unmatched.

### Predefined suggestions

Closing a local task with the checkpoint CLI can return `lessonSuggestions`. Three rules recognize adapter checks, archive integrity tests and positive/negative retrieval checks. All steps must be marked verified. A match is a review prompt, not proof. No queue write happens on close. The same commands work in any harness with access to the checkout and interpreters.

```sh
node tools/lesson_suggestions.mjs TASK_ID
node tools/lesson_suggestions.mjs TASK_ID RULE | python tools/skill_review.py preview -
```

Replace TASK_ID and RULE with the checkpoint ID and matching key. Inspect the referenced evidence locally before using `submit -` in place of `preview -`. Drafts include local task and step identifiers. Keep them local unless reviewed for sharing.

Use a short JSON file for one observed technique. Keep credentials, personal notes and raw transcripts out. Each field is a single line of up to 1000 characters. For example

```json
{"title":"Verify a catalog adapter","when":"Adding a new MCP client","method":"Launch its saved command and compare a returned document to the original.","evidence":"The four Windows launch commands returned the expected tars-memory document."}
```

Run from the shared checkout with a Python 3 interpreter.

```sh
python tools/skill_review.py preview proposal.json
python tools/skill_review.py submit proposal.json
python tools/skill_review.py list
```

Preview and list are read-only. Submit appends a candidate to memory/REVIEW_QUEUE.md. Equivalent case and spacing in the condition and method share an ID. A repeat leaves the first evidence intact. Different wording can still describe the same technique, so compare against existing skills and workflows during review.

After Amir decides, use `python tools/skill_review.py accept ID "reason"` or `python tools/skill_review.py reject ID "reason"`. Decisions are appended. Use list for the resulting status because generic queue headings describe the original intake. Acceptance records a decision only. Implementing, testing and registering a skill is separate. Clients without Python can prepare the same JSON and hand it to a capable client. Only harnesses using this checkout share the queue.

### Registering approved techniques

Run `python tools/publish_skill.py ID tars-example` after acceptance. Inspect the preview for portability and private details in the title, method and condition. Add `--apply` to create version 1.0.0 in the shared catalog. Repeat the preview command to verify the registration. Existing names and changed files are protected against overwrite. A new server process loads the new catalog. Registration does not publish to an external service or modify offline snapshots.

## Vault references

Technical vault notes are reference views, not deployment truth. Mark copied material with status, source, and review date. Keep original history available. Never synchronize secrets or whole personal notes into Git automatically.
