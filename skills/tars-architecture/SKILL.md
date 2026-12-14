---
name: tars-architecture
description: Amir OS entrypoints, authority model, and TARS project structure
when_to_use: "When understanding Amir OS routing, authority rules, or the TARS project structure"
allowed_tools: Read, Grep, Glob, Bash
version: 1.1.0
requires_skills: []
references:
  - START_HERE.md
  - identity/COLLABORATION.md
  - AGENTS.md
  - MEMORY_PROTOCOL.md
  - HEAD.md
  - PROJECT_STATE.json
  - projects/tars-face/AGENTS.md
---

# TARS & Amir OS Architecture Skill

## Entrypoint & Authority Order

1. `START_HERE.md` — portable task router (paired with `identity/COLLABORATION.md` for collaboration preferences)
2. `AGENTS.md` — repository rules, safety checks, and `task_checkpoint.mjs` workflow
3. `MEMORY_PROTOCOL.md` — single-owner truth model (Git for source, `PROJECT_STATE.json` for declared gates, live checks for Pi runtime, Obsidian for personal learning)
4. `HEAD.md` + `projects/tars-face/AGENTS.md` — TARS navigation, runtime mode, and architectural invariants (verify `tars.local` separately before runtime claims)

Legacy files (`docs/archive/AGENT_RULES.md`, `docs/archive/BOOT_PRECEDENCE.md`, `docs/archive/Boot.md`, `.agents/AGENTS_GLOBAL.md`, `memory/archive/*_v2.md`) are thin pointers or historical context only—never treat them as current authority or reload old persona/budget directives.

## Repository Layout

```text
Amir_OS/
├── START_HERE.md              # Portable entrypoint & task route table
├── AGENTS.md                  # Repository safety & operational rules
├── MEMORY_PROTOCOL.md         # Information ownership & retention rules
├── HEAD.md                    # TARS operational navigation
├── PROJECT_STATE.json         # Declared TARS checkpoint & acceptance gates
├── RELEASE_STATE.md           # Candidate vs deployed release split
├── identity/                  # COLLABORATION.md (stable contract), PROFILE, COACH_MODE
├── docs/                      # Homelab network & quick reference, interruption recovery, archive/
├── memory/                    # Dated sessions/ & historical archive/ context
├── projects/
│   ├── tars-face/             # TARS 3D frontend + Node runtime server
│   └── my-agent/              # Terminal AI client for OmniRoute
├── skills/                    # Optional portable skill docs (not auto-loaded)
├── workflows/                 # Optional portable workflow docs (not auto-loaded)
└── tools/                     # Bootstrap, preflight, checkpoint, health & vault checks
```

## Key Principles

- **Load only task-relevant context** — personal study uses the Obsidian vault (`Home.md` / `Learning Queue.md`) without loading TARS history
- **Verify source vs runtime separately** — Windows is development; `tars.local` (`192.168.0.104:8080`) is production
- **Preserve raw history** — generate bounded views with `tools/continuity_bootstrap_v2.py`; never truncate source records
- **Protect focus & boundaries** — complete agreed scope with proportionate verification
