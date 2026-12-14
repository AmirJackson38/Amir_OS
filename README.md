# Amir OS

> Continuity files for AI-assisted work across clients. This is not a model and not an automatic memory service: a client must be pointed here.

## Start

1. `START_HERE.md` — primary entrypoint and task route table.
2. `identity/COLLABORATION.md` — stable collaboration preferences.
3. `MEMORY_PROTOCOL.md` — ownership and authority when files disagree.
4. `AGENTS.md` — rules for work inside this repository.

Client wiring on this machine:

| Client | Loads |
|---|---|
| opencode | `START_HERE.md` via global config `instructions`; repository `AGENTS.md` auto-loaded |
| Claude / Gemini | thin repository pointers `CLAUDE.md` / `GEMINI.md` |
| Other harness/CLI | `C:/Users/Admin/.agents/AGENTS.md` or the explicit instruction in `AGENT_ENTRYPOINTS.md` |

No client reads this contract without one of those hookups. A client's own persona does not override these files; state the conflict and follow `MEMORY_PROTOCOL.md`.

## Authority

- The current user request sets scope. Historical handoffs are context, not permission to replay actions.
- `PROJECT_STATE.json` declares the TARS software checkpoint and separate acceptance gates.
- `HEAD.md` is TARS navigation, not live deployment proof. Git verifies committed source; dated runtime checks verify deployment.
- Obsidian owns personal learning evidence. Do not copy private notes, vault contents, or credentials into this repository.
- Historical boot/character files and `memory/*_v2.md` are context only.

## Layout

| Path | Purpose |
|---|---|
| `START_HERE.md`, `AGENT_ENTRYPOINTS.md`, `AGENTS.md` | entrypoints and repository rules |
| `identity/`, `MEMORY_PROTOCOL.md` | collaboration preferences and memory ownership |
| `HEAD.md`, `RELEASE_STATE.md`, `PROJECT_STATE.json`, `ROADMAP_RECONCILIATION.md`, `KNOWN_ISSUES.md` | TARS state, release, and open verification |
| `docs/` | homelab, runtime-check, handoff, archived pointers (`docs/archive/`), and reference documents |
| `projects/tars-face/` | TARS project source and documentation |
| `memory/` | dated session records (`sessions/`), historical archive (`archive/`), and `FOUNDATION_HANDOFF.md`; see `memory/README.md` |
| `tools/` | bootstrap, journal, tests, and maintenance tools; see `tools/README.md` |
| `skills/`, `workflows/`, `manifest.json` | optional portable documents and a non-authoritative component index |
| `goals/`, `ideas/`, `learning/` | pointers to Obsidian vault; personal tracking lives there |

## Checks

```powershell
node tools/agent_bootstrap.mjs --route general   # live Git and declared state; no Pi proof
python tools/continuity_bootstrap_v2.py          # bounded continuity view, read-only
python tools/health_check.py                     # repository, manifest, memory-size audit
node tools/test_memory_hooks.mjs
node tools/test_task_checkpoint.mjs
python tools/test_memory_safety.py
```

These do not verify live TARS production, hardware, backups, or learning mastery. For multi-step mutation work, use `node tools/task_checkpoint.mjs` as described in `docs/INTERRUPTION_RECOVERY.md`.

## Machine facts

Host hardware and homelab inventory live in `docs/home-lab-network.md` §3a. Verified 2026-12-14: TARS Raspberry Pi 4 has 4GB RAM (3.7 GiB usable; `free -h`); the admin workstation is a Lenovo ThinkPad E15 Gen 1, Ryzen 5 3500U, 8GB RAM (5.89 GiB usable), Radeon Vega 8.

## History

Earlier README content, old boot instructions, and persona/persona-limit files remain in Git history. Do not load full history by default; generate short views when needed.
