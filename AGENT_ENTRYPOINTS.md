# Agent entrypoints

Portable entrypoint: `START_HERE.md`. Stable collaboration preferences: `identity/COLLABORATION.md`. Repository rules: `AGENTS.md`.

On Windows, the repository is `C:/Users/Admin/Documents/Amir_OS`. The shared pointer is `C:/Users/Admin/.agents/AGENTS.md`. Claude and Gemini repository pointers route to the same contract.

Known wiring on this machine: opencode's global config injects `START_HERE.md` through `instructions`, and this repository's `AGENTS.md` is auto-loaded inside it. Clients without config support use the shared pointer or the explicit instruction below. No client reads this contract automatically without one of those hookups.

## TARS across clients

### Shared skill and workflow catalog

For a portable workflow-only copy, use `node tools/knowledge/build.mjs INSTALL_DIR NEW_OUTPUT_DIR` from the repository root. INSTALL_DIR is a separate npm directory containing @knolo/core 6.2.6 (tested with @knolo/cli 6.2.12). Run `node NEW_OUTPUT_DIR/read.mjs` to verify. See [offline usage](tools/knowledge/README.md). The builder uses an explicit list of nine workflows. Review changes before moving the snapshot to another device.

Use the local checkout with Node 18+ and no installed packages. From the root run

```sh
node tools/tars_workflows.mjs list
node tools/tars_workflows.mjs list "regression"
node tools/tars_workflows.mjs read tdd
node tools/tars_workflows.mjs export
```

The export is a JSON array of registered skill and workflow texts with SHA-256 hashes over UTF-8 text normalized to LF. Review it before sharing. Without Node, follow the paths in manifest.json or supply one Markdown document directly to the model. Referenced project files remain separate.

For stdio MCP, launch Node with the absolute path to tools/tars_workflows.mjs and the argument `mcp`. Generate a local configuration fragment using `node tools/tars_workflows.mjs config opencode` or `node tools/tars_workflows.mjs config json` for clients using mcpServers. Merge only the server entry into existing settings. Regenerate on each device. Restart the server after edits.

Call `tars_catalog` with {} for metadata, {"query":"regression"} for literal search or {"id":"tdd"} for one document. This server reads the catalog at startup. It never runs workflows or grants tools. Context Mode remains a separate optional adapter.

Use one local checkout per device. Replace the example root with the actual checkout. Start a fresh session after changing rules. Each provider handles its own sign-in, limits, tools and permissions. Pass a relevant, reviewed handoff for continuity; chat histories do not transfer automatically.

| Client | User-level wiring |
|---|---|
| OpenCode | Add the absolute path to `START_HERE.md` to `instructions` in `~/.config/opencode/opencode.jsonc`. |
| Antigravity app and `agy` | In `~/.gemini/GEMINI.md` include `@[Startup](~/Documents/Amir_OS/START_HERE.md)` and `@[Contract](~/Documents/Amir_OS/identity/COLLABORATION.md)` on separate lines. |
| Codex CLI | Use the pointer below in `~/.codex/AGENTS.md` (check for `AGENTS.override.md` first). |
| GitHub Copilot CLI | Use the pointer in `~/.copilot/copilot-instructions.md`. |
| Other chat clients | Paste the output of `node tools/tars_profile.mjs` into the system instructions. Refresh after changes. |

For Ollama, choose an installed base from `ollama list`. With PowerShell 7, in the repo, use a new filename and unused model name:

```powershell
node tools/tars_profile.mjs --ollama BASE:TAG | Out-File -NoClobber -Encoding utf8NoBOM Modelfile.tars
ollama create tars -f Modelfile.tars
ollama run tars
```

This builds a snapshot; regenerate it after framework changes. For live file routing use an agent client with filesystem access. Test in a fresh chat: “What is your working name? When do you continue after two failed approaches? What tools and context do you actually have?” Expect TARS and new evidence or a distinct testable hypothesis.

## Pointer for clients with file access

> Read C:/Users/Admin/Documents/Amir_OS/START_HERE.md and follow the route relevant to my request. Tell me if you cannot access it.

Do not assume every client automatically discovers the shared pointer. A future local model needs file access or a caller that supplies the selected files; the model itself does not acquire persistent memory from a path.

For TARS repository work run `node tools/agent_bootstrap.mjs`. For a bounded continuity view run `python tools/continuity_bootstrap_v2.py`. Neither verifies production.

On the Pi the checkout is `/home/admin/tars-face`; use the root entrypoint if present, otherwise `projects/tars-face/AGENTS.md`.

The Obsidian vault is a separate learning/wiki workspace: `C:/Users/Admin/Documents/Amir's Obsidian Vault`. Start at Home. See `MEMORY_PROTOCOL.md` for ownership.
