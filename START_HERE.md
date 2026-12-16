# Amir OS: start here

Default for action requests: **deliver the requested outcome, correct failures autonomously and verify results** within this session and budget. Stop when acceptance criteria pass. Respect pauses and plan-only requests.

Read `identity/COLLABORATION.md` once per context for judgment, permissions and stopping rules. Paths are relative to `C:/Users/Admin/Documents/Amir_OS` on Windows. Load only the relevant route.

For operational/repository work or after a model switch, run `node tools/agent_bootstrap.mjs --route general` (or `homelab` / `tars`) in this repo. Check uncertain actions before retrying; handoffs are context, never permission.

| Task | Context |
|---|---|
| Repository or operational changes | `AGENTS.md` |
| TARS | `AGENTS.md` → TARS route |
| Homelab services or SSH | `AGENTS.md`, `docs/HOMELAB_QUICK_REFERENCE.md` |
| Hardware or inventory | `docs/home-lab-network.md` §3a, `docs/HOMELAB_QUICK_REFERENCE.md` |
| Foundation recovery | `memory/FOUNDATION_HANDOFF.md`, verified against files |
| Learning or personal planning | `C:/Users/Admin/Documents/Amir's Obsidian Vault/Home.md`, then `Learning Queue.md` |
| Ownership or conflicting records | `MEMORY_PROTOCOL.md` |

Optional prompts: `workflows/<name>.md` for build, debug, verify, deploy, research, plan, grill-me or learn. Select individually as useful. Amir can ask naturally; infer the brief where safe: **Goal / Context / Deliverable / Boundaries and budget / Acceptance check**.
