# SESSION 2026-12-16 - Premiere Pro MCP bridge on Spectre

## Outcome
Premiere Pro 2025 (25.1.0.73) on Spectre is now drivable over MCP from this ThinkPad. No REA involved; REA is for binary analysis, not app control.

- Installed `adobe-premiere-pro-mcp` globally on Spectre (npm bin: `premiere-pro-mcp`), then `premiere-pro-mcp --install-cep`:
  - CEP panel `MCPBridgeCEP` at `C:\Users\AMIRJ\AppData\Roaming\Adobe\CEP\extensions\MCPBridgeCEP`
  - PlayerDebugMode=1 for CSXS.9-15 (already present except CSXS.8)
  - Bridge temp dir `C:\Users\AMIRJ\AppData\Local\Temp\premiere-mcp-bridge`
  - Also wrote MCP entries into VS Code Copilot (`mcp.json`) and Claude Desktop config on Spectre
- Restarted Premiere; opened the panel once via Window > Extensions > Premiere Pro MCP (Extensions list only populates with a project open). Panel auto-starts the bridge; no Start click needed.
- Opened the user's recent project `Water Board Short Film.prproj` to enable the panel (left open, no edits made).

## Evidence
- `bridge-heartbeat.json`: `{"started":true,"scriptOkAt":1797449840985}`
- `verify_premiere_connection`: `status: connected`, `bridge: responsive`, Premiere `25.1.0 build 73`, project `Water Board Short Film.prproj`, active sequence `C0023` (`8b0b76ba-8ad0-4ab0-b38e-b91a6e7c851a`), `readOnly: false`
- `list_sequences`: 1 sequence `C0023`, 1920x1080, 15 video + 7 audio tracks, ~309.98 s
- CEP logs: `CEPHtmlEngine12-PPRO-25.1.0-com.mcp.premiere.cepbridge.panel(.panel-renderer).log`
- Driver test: `node C:\Users\AMIRJ\tools\prem\driver.js get_version_info "{}"` returned `{"version":"25.1.0","build":"73"}`

## How it is driven today
`node C:\Users\AMIRJ\tools\prem\driver.js <tool-name> "<json-args>"` on Spectre (JSON-RPC handshake piped into `premiere-pro-mcp`; driver exits when the tool reply arrives). Tool catalog is 284 tools via `search_tools`/`invoke_tool`.

## Uncertainty
- The MCP server is not yet registered in this opencode client config; calls go through `driver.js` over SSH (a client restart would be needed for native tool use).
- Editing tools are unverified; only connection + list tools were exercised. All edits must be tested on a duplicate project first.
- Panel persistence across Premiere relaunches depends on the saved workspace; if the bridge heartbeat disappears, reopen Window > Extensions.
- The Premiere install is a cracked copy; no licensing/activation components were touched or modified. Adobe processes were only started/stopped normally.

## Next action
1. Add the server to opencode config (`command: C:\Program Files\nodejs\node.exe`, `args: C:\Users\AMIRJ\AppData\Roaming\npm\node_modules\adobe-premiere-pro-mcp\dist\index.js`, `env: PREMIERE_TEMP_DIR=...`) and restart the client for native tool use.
2. Dry-run a keying + audio-sync workflow on a duplicated test project: Ultra Key on green screen clips, marker/beat sync from the audio file, assemble a music-video rough cut.
3. Consider DaVinci Resolve Studio (21.1+ has built-in MCP) if a licensed NLE is preferred; Resolve is not installed on Spectre (empty folder only) or the ThinkPad.

## Metadata pass (2026-12-16, same day, later)

Project `Out of Sight Out Of Mind.prproj` (5 sequences, 64 project items) received professional XMP metadata on every item: dc:title (auto from project name + item), dc:creator/publisher = Amir Jackson, dc:description, dc:subject bag (Music Video, Hip-Hop, Filming, Compositing, project, item type), dc:rights (© 2026 Amir Jackson), xmpRights Marked/UsageTerms, dc:type/format/identifier/source/language/date, photoshop:Headline/Credit/Source, xmp:CreatorTool/MetadataDate. Existing xmpMM DocumentID/InstanceID/OriginalDocumentID were preserved per item. Project saved.

- Tooling: `C:\Users\AMIRJ\tools\prem\metadata.js` (batch runner, `--resume --limit --test --dry`), template `metadata-template.json` (variables `{{projectName}} {{projectStem}} {{itemName}} {{itemBaseName}} {{itemType}} {{year}} {{dateISO}}`), progress log `metadata-applied.jsonl` (64/64).
- Evidence: chunked runs "SUMMARY: ok=18/18/18/5 fail=0" + earlier 23, each ended with "SAVE: saved"; spot-check `get_xmp_metadata` on 000f4253 returned the full packet with all fields and preserved xmpMM IDs; `get_offline_media` count=0 (Premiere reports no offline items despite the memory-card concern).
- Note: MCP panel was reopened via Window > Extensions after the user closed it.
- Uncertainty: per-item dc:source records mediaPath (e.g. D:\PRIVATE\M4ROOT\CLIP\...); if the wrong card is inserted, paths may not match later. Exact wording is template-driven - edit metadata-template.json and rerun with --resume (delete metadata-applied.jsonl to retag all).
- Next action: rerun `node metadata.js` (from C:\Users\AMIRJ\tools\prem) after template edits; start keying/audio-sync tests on a duplicated sequence.
- Desktop shortcut added on Spectre: `Tag Project Metadata.lnk` -> `C:\Users\AMIRJ\tools\prem\Tag Project Metadata.cmd` (runs metadata.js with args; pauses on exit), custom icon `tag-metadata.ico` (AJ monogram, purple ring + play triangle). Verified created via prem-shortcut.ps1 output.

## Render/metadata test attempt (2026-12-16)

- `export_sequence` queued an AME job (`7ca243b0-34cd-482e-a9d6-c143251119ca`, 0-4 s in/out of C0065) but AME cannot run: `C:\Program Files\Adobe\Adobe Media Encoder 2023` contains only `Adobe Media Encoder.exe.bak` and `.bak` DLLs (crack/patch leftover). Not touched - licensing boundary. Sequence in/out cleared afterwards via `clear_sequence_in_out`.
- `exportAsMediaDirect` is undefined in Premiere 25.1 ExtendScript; only `app.encoder` (AME) remains for video export.
- `capture_frame` works (exportFramePNG) and produced `Desktop\Exports\frame-test.png`; scanned bytes show Premieres own XMP (xpacket present) but no `dc:title`/creator - project metadata does NOT automatically flow into exported files.
- Export preset `Amir Professional Sony Settings.epr` is XML with `DoMetadata=true`; embedded title/author come from the Export screens Metadata section.
- GUI Export screen is custom-drawn (all Edit child windows read empty); posted WM_COMMAND 11240 + Enter did not start a render. Remaining path: user exports once via Ctrl+M, then inspect the file.

## Next action
User will optionally click Export once; then scan the produced file for embedded XMP fields and tune the export Metadata section until title/creator/copyright match the project metadata.
