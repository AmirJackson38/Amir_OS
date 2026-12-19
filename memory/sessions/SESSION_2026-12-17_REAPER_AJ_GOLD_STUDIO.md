# REAPER - AJ Gold Studio template + theme, 2026-12-17

## Outcome

Built, deployed and live-verified the all-in-one REAPER project template, 25 track templates and the AJ GOLD STUDIO theme on Spectre.

- Default new-project template: `ProjectTemplates\Amir Jackson - Hip-Hop Pro Studio.rpp` (also deployed as `Amir Jackson - MASTER STUDIO.rpp`); `reaper.ini` `newprojtmpl=ProjectTemplates\Amir Jackson - Hip-Hop Pro Studio.rpp`.
- Live REAPER audit after reload: 41 tracks, names/folders/colors/layouts loaded; `ISBUS 2 -3` accepted with folder depth returning to 0 at track 35 and prints top-level; **track 7 REC - LEAD VOX armed** (`REC 1 0 1 0 0 0 0 0`; `I_RECARM=1` on track 7 only); routing verified through `GetTrackSendInfo_Value` (VOCALS BUS -> BEAT sidechain + FX/prints; vocal sends to FX returns; MASTERING -> print 36, MIX BUS -> 37, BEAT BUS -> 38, FX RETURNS -> 39, VOCALS BUS -> 39/40); 7 markers, project length 128 s, master FX 3 loaded (JS Loudness Meter, JS Goniometer, Pro-L 2). Track FX 127 total, all unique FXIDs; Auto-Tune Pro is bypassed (`BYPASS` state carried from the old template chunk; `offline=false` so the plugin loaded).
- Layout strings used (`dh/dj/dk/dl/dm/dn/do/da...`) all confirmed present in `theme\inquasar\INQUASAR\rtconfig.txt`.
- Track templates: `insert_track_template` inserted Lead Vocal, REC Lead Vocal (Armed) (arm=1), FX Return - Plate, FX Return - Chorus Mod; FX loaded (Auto-Tune bypassed as saved); project reloaded clean afterwards.
- Theme: `ColorThemes\AJ GOLD STUDIO.ReaperThemeZip` activated live with `reaper.OpenColorThemeFile` (returned true); `reaper.ini` `lastthemefn5=C:/Users/AMIRJ/AppData/Roaming/REAPER/ColorThemes/AJ GOLD STUDIO.ReaperThemeZip`.
- Cleanup: template tab closed via action 40860 (was clean, unmodified since reload); active project returned to `C:\Users\AMIRJ\Documents\REAPER Media\6am in london.rpp`; 3 tabs remain (two untitled + 6am), untouched/unsaved. Bridge config gates restored (audio/save/script = false) and `reload_bridge` confirmed CONNECTED with heartbeat current.
- Backups on Spectre: old template `Amir Jackson - Hip-Hop Pro Studio.rpp.bak-20261216-preAJGOLD` (387,611 bytes); bridge `bridge_config.json.ajbak`.

## Evidence

- Local builder `C:\Users\Admin\Documents\AJ GOLD STUDIO - Source\build_template.py` fixed (UTF-8 manifest, old FX chains restored, stray top-level CHAIN tracks removed, clean EXTENSIONS tail, REC armed row, tpldefs mapped to new indices); build exit 0; 41 tracks, 4569 lines, 367,468 bytes. (Originally at `C:\Users\Admin\AppData\Local\Temp\opencode\rea`; entire source folder was moved to the permanent Documents path on 2026-12-17 UTC.)
- Live diag: before fix `REC 0 0 1...` gave `I_RECARM=0`; API set test gave `REC 1 0 1 0 0 0 0 0` and `I_RECARM=1`. Rebuilt, redeployed (`deploy_update.ps1`), reloaded via `aj_reload_verify.lua` -> `armed:[7]`, sends map read back, 41 tracks.
- Template insertion results: indices 42-45 added (LEAD VOX, REC - LEAD VOX [ARMED] arm=1, FX PLATE, FX CHORUS / MOD), reload restored 41.
- SHA256 (first 16): local/remote default template and MASTER STUDIO both `832F19F31D0D679A`; theme `455B268070F25976`; Lead Vocal template `D68C0F7ED7F92C11`; REC Lead Vocal (Armed) `636F0CF01BF13F7D`. Remote TrackTemplates count 27 (25 new + 2 pre-existing).
- Bridge status after cleanup: `CONNECTED: heartbeat ... project: 6am in london.rpp`; gates audio=False save=False script=False.

## Uncertainty

- No audio/listening validation possible.
- `I_HEIGHT`/`I_WNDHEIGHT` returned 0 for all tracks in live API, though `TRACKHEIGHT` values are persisted in each chunk; visual UI rendering not inspected.
- Auto-Tune Pro enabled=0/offline=false on vocal tracks; this matches the old template's saved bypass state, not a load failure.
- Theme appearance verified by build/preview and `lastthemefn5`, not by live screenshot.
- Two untitled tabs and `6am in london.rpp` remain dirty/unsaved as they were; never saved over.

## Closeout verification (post-record)

- Checkpoint `reaper-template-20261216` prepared, resolved verified and closed at revision 4; record `memory/sessions/SESSION_2026-12-17_REAPER_AJ_GOLD_STUDIO.md`.
- Final bridge status CONNECTED with project `6am in london.rpp`, heartbeat current; `reload_bridge` scheduled and confirmed; gates audio/save/script all false.
- Remote hashes matched local for both RPPs (832F19F31D0D679A), theme zip (455B268070F25976), Lead Vocal and REC Lead Vocal (Armed) templates; `reaper.ini` has lastthemefn5 = AJ GOLD STUDIO.ReaperThemeZip and newprojtmpl = ProjectTemplates\Amir Jackson - Hip-Hop Pro Studio.rpp.

## Addendum: routing / setup guide embedded (same session)

- Expanded the template's project NOTES (77 lines) with quick start, where to record (red REC tracks), drag-and-drop beat/reference instructions, full routing map, mix bus + mastering chain, per-track send summary, FX returns, print/stem workflow, track-template list, theme and pre-delivery checklist.
- Added companion `ProjectTemplates\AJ GOLD STUDIO - HOW TO.txt` (5,996 bytes) and updated both template RPPs; backed up previous new template as `.bak-20261217-preHOWTO` (367,468 bytes).
- Live verification via bridge in a temporary new tab: notes read back via `GetSetProjectNotes` (content correct), 41 tracks, only track 7 armed, guide file exists; tab closed, prior tabs/active project untouched. Bridge script gate restored to false and reloaded (CONNECTED). Remote SHA256 matches local: RPP `9A188E0A82F445DE`, guide `3E3A375071004474`.

## Guide update (plain-English "why" edition)

- Rewrote only the standalone `ProjectTemplates\AJ GOLD STUDIO - HOW TO.txt` (11,165 bytes, SHA256 `82A17462A4F8711D`) with a dummy-proof explanation of each stage/bus/send/print and troubleshooting; embedded Project Notes left unchanged. Deployed and hash-verified.

## Obsidian copy

- Created `C:\Users\Admin\Documents\Amir's Obsidian Vault\04 Knowledge Base\Audio & Mixing\AJ GOLD STUDIO - Template Guide.md` (11,229 bytes) with the full plain-English guide in markdown; REAPER copies unchanged.

## Next action

User can open a new project tab (or restart REAPER) to get the AJ Gold Studio template and theme; adjust Auto-Tune bypass per taste, and continue with real vocal/beat tracking tests. No further tool actions pending.

## Addendum: render presets, recording defaults and metadata (2026-12-17 UTC)

### Outcome
- Installed four full render presets in `%APPDATA%\REAPER\reaper-render.ini` (982 bytes, SHA256 prefix `D5B4255A7EBFE831`): `MASTER - WAV 24-48 (Release)`, `STREAM - WAV 16-48`, `SHARE - MP3 320`, `STEMS - WAV 24-48 (Selected Tracks)`. Each has `<RENDERPRESET>`, `RENDERPRESET_OUTPUT` and `RENDERPRESET_EXT` records; EXT explicitly disables normalization/brickwall/fades.
- Updated and deployed the template (`372,741` bytes, 41 tracks, 4,657 lines, SHA256 prefix `D8CC5C4480B87A64`) under both resource names. Recording default is 24-bit WAV with BWF (`RECORD_CFG` `ZXZhdxgAAA==`). Render header now uses 24-bit BWF `ZXZhdxgEAA==`, `Renders`, `$project - MASTER`, dither off, `RENDER_STEMS 512` (embed metadata). BWF description is `$project - Amir Jackson session`; `TDRC $year` added; no invented Album/Track/Key/ISRC/Publisher.
- Rewrote guide sections in both standalone `ProjectTemplates\AJ GOLD STUDIO - HOW TO.txt` (15,120 bytes, SHA256 prefix `2323C192783A2486`) and Obsidian `AJ GOLD STUDIO - Template Guide.md`: pre-recording 30-second check, render/export presets, loudness targets, metadata/findability, troubleshooting and pre-delivery checklist.
- Backup before overwrite: `C:\Users\AMIRJ\tools\aj_tmp\backup_20261217-render` (both prior templates, prior HOW TO, `reaper.ini`); no prior `reaper-render.ini` existed.

### Evidence
- Preset file parsed with a Python mimic of cfillion's tokenizer/schema: each preset has valid format/out/ext token counts; format blobs decode to `evaw 0x18 0x04 0x00` (24-bit), `evaw 0x10 0x04 0x00` (16-bit), known MP3 cfg. Mespotine docs confirm `RENDERPRESET_EXT` layout and immediate reload on next Render-dialog open; cfillion confirms dither token is bitmask (dither master=1, noise shape master=2; 3 = both).
- Scratch render tests on `C:\Users\AMIRJ\tools\aj_tmp\render_test\test.rpp` (copy of new template) with a 2 s 440 Hz stereo 24-bit tone, action `42230` auto-close; SWS present and `41824`/`42230` confirmed via `kbd_getTextFromCmd`:
  - MASTER: `Renders\test - MASTER.wav`, 865,578 bytes, 3.0 s incl. 1 s tail, 24-bit/48 kHz stereo; chunks `fmt/bext/iXML/id3/junk/data/LIST`; BWF desc `test - Amir Jackson session`; ID3 TDRC `2026`, TLAN `eng`, TPE1/TPE2 `Amir Jackson`, TCON `Hip-Hop/Rap`, TBPM `120`; INFO tags present.
  - STREAM: `Renders\Streaming\test - STREAM.wav`, 577,578 bytes, 16-bit/48 kHz stereo with BWF/iXML/id3/LIST; project dither set to 3 (dither master + noise shape master).
  - SHARE: `Renders\Share\test - SHARE.mp3`, 122,521 bytes; ID3v2.4 with full tags; first MPEG header `0xfffbe444` = MPEG-1 Layer III, 320 kbps, 48 kHz stereo, 127 frames (~3.048 s).
  - STEMS: selected `RENDER TEST TONE` only, `Renders\Stems\RENDER TEST TONE.wav`, 865,578 bytes, 24-bit/48 kHz stereo with metadata. Relative subdirectories were auto-created.
- Remote final hash check matched local for both RPPs, HOWTO and presets; `reaper-render.ini` has 4 `<RENDERPRESET>` and 4 `RENDERPRESET_EXT` lines.

### Incident and cleanup
- First probe script called `reaper.Main_openProject(test.rpp)` and replaced the live tab with the test project; the bridge went stale and its watchdog restored it after ~32 s. The live project file `6am in london.rpp` had its mtime updated at 2026-12-16 19:27:44 -06:00 (now 18,767 bytes, SHA256 prefix `3E9A917A30DAF7E7`, 9 tracks) — likely REAPER saving its prior dirty state during the project switch or an autosave; no content edits were made by this work. Restored by opening the live project from the scratch tab; active is `C:/Users/AMIRJ/Documents/REAPER Media/6am in london.rpp`, 1 tab, 9 tracks, 44.1 kHz, `dirty=0`. Tab layout is now a single live tab, not the 3 tabs recorded earlier.
- Bridge cleanup: `gates_off.ps1` -> audio=False, save=False, script=False; `reload_bridge` sent; final status `CONNECTED ... project: 6am in london.rpp`.
- Test scratch and outputs remain only under `C:\Users\AMIRJ\tools\aj_tmp\render_test` and local `deploy\render_test_remote2`; no test files were placed in user project folders except renders inside that scratch folder.

### Source relocation (asked by user after task closeout)
- Moved the entire `%TEMP%\opencode\rea` working tree (44.7 MB, 2,040 files) to `C:\Users\Admin\Documents\AJ GOLD STUDIO - Source`; temp path no longer exists.
- Updated `build_template.py` to derive `SRC` from `__file__`, and `theme\build_theme.py` to derive `SRC`/`OUT` from its grandparent path; removed all hardcoded temp paths. `py_compile` passed for both. Key hashes unchanged after move: template `D8CC5C4480B87A64` (372,741 B), HOW TO `2323C192783A2486` (15,120 B), `reaper-render.ini` `D5B4255A7EBFE831` (982 B). No one-click render buttons were created (user deferred).

### Uncertainty
- Render presets were not clicked in REAPER's native Render dialog UI; preset schema/format was validated against cfillion + Mespotine and the output formats/settings were verified by actual REAPER renders through project APIs. User should open File > Render > Presets once to confirm the four names appear (user later confirmed the presets are visible).
- All presets include a 1 s tail; decide whether that is wanted for MASTER/STREAM/SHARE (it is intentional for reverb tails, adds 1 s to test file).
- Recording format change in the template was verified in the RPP header only; no mic/audio input exists on this host to test an actual recording.
- Whether the live project write at 19:27:44 was triggered by `Main_openProject` or by REAPER autosave cannot be distinguished; its current file opens cleanly with 9 tracks and was left saved as REAPER wrote it.
