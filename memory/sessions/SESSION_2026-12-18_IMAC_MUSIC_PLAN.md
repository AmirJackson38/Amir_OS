# iMac music library — 2026-12-18

Prepared docs/IMAC_MUSIC_LIBRARY_REORG_PLAN_2026-12-18.md and local project-review.html under .amir-state/assessments/imac-media-2026-12-18. No iMac edits.

Inventory SHA-256 matched summary. HTML readback covered 693 projects: 677 distinct suggested paths, 10 projects in five collisions and six portability holds. Raw filenames supersede CSV spacing counts (215 affected). Existing loss: 417 paths across 189 projects. Browser interaction, media mapping and REAPER playback untested.

Live check: REAPER running, only boot SSD visible as external physical storage. Next: review names, connect independent DAS, save and quit REAPER, refresh baseline and verify full backup plus sample restore before rehearsal on a separate working copy.

Revision 9 verified the planning record; migration remains active pending the backup. In the preview, select Naming holds to review the 16 unresolved destinations.

## Live organization, December 18

Owner prioritized organization and deferred backup. Published `~/Documents/REAPER Library/Projects` on iMac with 693 named Finder aliases by initial, plus `Search.html`. Normalized spacing and credit markers; date and track counts distinguish collisions. Source files retain original names and paths. Local generator: ignored assessment `finder.mjs`.

First staging verification encountered a PyObjC return type mismatch. Inspected 694 staged files, corrected verifier and resolved all 693 targets before publication, after publication and in a fresh verification pass. Index bytes matched and project hashes stayed stable during verification. No REAPER launch/playback or browser interaction tested. Next: save and quit REAPER before physical source naming work; credit attribution and existing missing media remain open. Keep generated view separate from source scans.

## Physical library and audio pass — December 18 (supersedes alias view)

Owner closed REAPER and requested physical organization with DAS deferred. Published `~/Documents/REAPER Library` via APFS directory exchange. Real projects in `Projects/<initial>/<name>/`, per-project Media/Renders, shared audio, Inbox, Archive, `Search.html`, `_Library/Paths.json` and `Missing.json`. Independent editable APFS files share storage with originals; no disk-failure protection. Prior aliases parked in Documents/.REAPER-aliases-1218; legacy REAPER Media left intact. Use the new tree going forward; old sessions are separate edits.

Staged and post-publish checks: 693 RPPs, non-path text preserved, all 15,216 FILE references checked. 504 all paths present; 189 with 416 distinct existing gaps (439 memberships); exact leading space fixed a false positive in old inventory. 183 shared assets, 469 outside dependencies brought in. Staged SHA-256 comparisons passed for 30,049 non-RPP files (68,919,162,675 bytes), including 2,347 backups. Core Audio read initial frames from all 5,678 present assets after correcting test buffer alignment. No full playback, REAPER runtime, plugin, backup restore or render acceptance yet.

Verified 69 exact path changes in reaper.ini (50 recent, 17 tabs, two last-project fields); original `.pre-library-1218`, retargeted `.pretune-1218` beside ini. Tune readback: 256-frame Scarlett request, corrected inactive rate field to 44100 (override remains off), limited Downloads scanning to three VariMoon folders. Mac Cloudmax in system VST3; Windows copy and patched EVE-MP5 folder outside new scan. EVE may be unavailable. Roll back only with REAPER closed after checking newer edits. Local scripts under ignored assessment: studio.mjs/py, recent.py, audio_check.py, profile.py.

Next: test clean session, Scarlett monitoring, plugins and scratch render before cleanup. `_Library/Cleanup Review.txt` lists 64 candidates totaling 2,460,750,584 bytes. No deletions; age isn't proof of disuse. Preserve song ZIPs, plugin sources and recovery tools. Do not discard original tree or assume every archive is independently playable.

## Roadmap follow-up — December 18

Amir reported successful opening. REAPER closed at inspection. Studio Reports under Documents/REAPER Library contains ten verified CSVs: 693 unique session IDs and actual paths, 2,193 saved tags (suggestions separate), 248 effect entries, 426 plugin bundles, 24 top-level apps, 39 startup plists. 22 of 28 checked ZIPs contain music/project entries. Chrome RSS sum ~1.2 GiB at sampling; swap use ~36 MiB. No reason established to disable services by age.

Recovery Auditions: 83 of 416 missing paths had leads, 333 unmatched. 88 candidate header/hash checks passed after resuming the cross-volume copy. Published 41 separate audition RPPs with 81 tentative targets and 221 substituted FILE occurrences, verified 28 have no missing paths. Main project hashes verified against creation-time digests. Start Here.txt and Listen.html guide review. Filename matches do not confirm take identity. Next: listen before promotion; verify recording and render locally.

Verified four superseded/incompatible DMGs moved to Trash (77,746,606 bytes, still recoverable). Restore to vacant original paths from Studio Reports/Installer Moves.json before emptying. Sequoia installer was removed to ~/.Trash (user confirmed Finder delete), leaving ~16.4 GiB available; OpenCore-Patcher remains installed for a future upgrade, which stays deferred. Eleven repeated plugin executable hashes included cross-format pairs. Removed one redundant VariMoon scan path; both binaries retained, x86_64 hash f7150e0ab3f9 prefix. Six scan roots verified against reaper.ini.pre-vst-review-1218; restore with app closed after checking for later edits. Reopening after this adjustment untested. Local assessment scripts remote.cjs, roadmap.py, auditions.py and scanpath.py.

## REAPER studio setup + MCP on iMac (December 19)

Outcome: Rebuilt the Spectre default studio template on the iMac and ported the reaper-daemon MCP to macOS 10.15.7 so REAPER is drivable from here. Template ProjectTemplates/Amir Jackson - Hip-Hop Pro Studio.rpp now loads cleanly (41 tracks + master, 130 FX, 0 offline), with AUTHOR Amir Jackson, RENDER_STEMS 512 (embed metadata), 48 kHz and SWS auto-color.

How: Fetched Spectre template and chains over sftp. Substituted plugins absent on the iMac: Auto-Tune Pro to TrapTune, Maag EQ4 to Pro-Q 3, AMEK Mastering to Pro-C 2, ValhallaVintageVerb to Pro-R, TriceraChorus to MetaFlanger, Blackhole to FrozenVerb, soothe2 to TDR Nova; Waves shell 14.12/11.0 to 9.92. Empty-state VST3 blocks load as not available, so repaired the live project through the bridge (106 commands in one undo block), then saved over the template with the project-save gate briefly enabled and restored. Installed 12 StoveGod/VC chain files in FXChains with substitute states patched from the saved template; Tory Lanez Clarity Vx became Pro-Q 3 because RX 10 Voice De-noise has no template instance. Moved old ProjectTemplates to _old-1219, installed Spectre sws-autocoloricon.ini, and set reaper.ini newprojtmpl, projauthor, projdefrecpath=Audio, copyimpmedia=1, autosave 3 min.

MCP: Copied 111 runtime files of reaper-daemon to /Users/owner/tools/reaper-daemon. Despite INSTALL requiring Python 3.10+, all modules compile and the server serves JSON-RPC under 3.8.2 (initialize, tools/list, get_status, get_context, batch, run_action, save_project). Scripts/__startup.lua loads bridge/reaper_agent_bridge.lua; bridge_config gates are back to false. Heartbeat and live project reads verified.

Performance: Run FX when stopped was keeping all 130 FX processing at about 140% CPU; toggled off (runallonstop=0) giving about 13%. Record monitors set off and the armed lead track disarmed.

Uncertainty: chain files were patched statically but not each loaded live; no record or render test yet; REAPER is left open on the template; recent-projects list holds temporary debug entries.

Next: open a song, verify record/render and a vocal chain, then mix.

## Doubted mix session (December 19)

Outcome: The open song Doubted - Prod. by Skeyez was moved onto the new studio template. A new tab from the template became Doubted - Prod. by Skeyez - MIX.RPP in the song folder, with the beat on BEAT (position 0, length 200.04 s) and the recorded vocal on LEAD VOX (position 25.714 s, length 49.091 s, source offset 10.130 s), preserving the original relative timing.

Steps and evidence: Beat and vocal source paths and offsets were read from the original project (get_items and the saved RPP). A first insert script reused the still-selected beat item, so the beat item was trimmed and the vocal stayed untrimmed; the next script repaired both items and re-bound their takes to the original Media files. The project was saved as MIX.RPP (397,465 bytes initially). REAPER kept the tab bound to an earlier stray save in Through the haze, so a later save wrote there; Main_openProject on MIX.RPP rebounded the tab, the stray file was moved to Trash, and save_project then wrote MIX.RPP. Playback measurement at the vocal section showed LEAD VOX peaking 2.624 (clipping); setting the LEAD VOX fader to -12 dB brought it to 0.637 with master 0.886 under Pro-L 2 and beat 0.191. Pro-Q 3, CLA-76 and CLA-2A on LEAD VOX and Pro-C 2 on BEAT were opened floating for the owner. Save and script gates were enabled only for these steps and restored to false.

Uncertainty: No listening was possible, so the balance is only a measured starting point; no render or final master has been produced.

Next: Owner audition, then tune the chain and render.

Correction after owner audition: the vocal still overpowered the beat and sounded dry. The LEAD VOX fader was set to -20 dB and all seven FX sends were switched to pre-fader (SLAP -12, PLATE 0, 1/4 DELAY -3, WIDTH -16, CHORUS -12, BLACKHOLE -18, CRUSH -6 dB), then saved to MIX.RPP. The chain in use is the default AJ studio strip (TrapTune bypassed, Pro-Q 3, CLA-76, CLA-2A, Pro-DS, Pro-Q 3), not an artist chain; Drake, Future, Tory Lanez and Roddy Ricch chains are installed but unapplied.

Second owner pass: LEAD VOX fader -24 dB and BEAT +2 dB; TrapTune enabled at 80% intensity and 65% speed; Pro-DS range raised to 10 dB with threshold -30 dB for smoothing; sends pre-fader SLAP -6, PLATE +4, 1/4 DELAY +3, WIDTH -16, CHORUS -9, BLACKHOLE -12, CRUSH -6 dB. Saved to MIX.RPP; gates restored.

Third owner pass: Pro-Q 3 Band 5 high shelf reduced +0.50 to -1.50 dB at 10.5 kHz; sends eased to SLAP -9, PLATE +1, 1/4 DELAY 0, CHORUS -12, BLACKHOLE -15 dB (WIDTH -16, CRUSH -6). Saved to MIX.RPP; gates restored.

Master render: time selection bars 12-38 (23.785-75.992 s) rendered through the master chain to Renders/Doubted - Prod. by Skeyez - MASTER (time selection).wav - 52.207 s, 48 kHz stereo 24-bit, 15,040,542 bytes, peak -1.01 dBFS, RMS -15.33 dB, integrated loudness about -12.33 LUFS (BS.1770 approximation). Audio-write gate enabled for the render only and restored.

## Lessons learned & troubleshooting (December 19)

- File transfer: scp from Windows failed on quoted remote paths. An sftp batch file with get/put lines worked; remote directories must exist before put.
- Remote Windows shell is cmd: use dir, type and findstr; dir /s /b /a-d lists files only. The local shell is PowerShell, which lacks grep/head/wc, so use Node for text processing.
- macOS remote scripts: remote.cjs runs /usr/bin/python, which is Python 2.7 on Catalina. Use /usr/bin/python3 for Python 3 syntax.
- REAPER project files are text XML. An FX block with no state lines loads as not available even when the plugin is installed; repair the live project through the bridge and save it, rather than hand-writing empty blocks.
- A killed or interrupted project load sets faultyproject in reaper.ini and shows a Project Load Options or warning dialog that blocks __startup.lua and the bridge. Detect a modal with sample and grep runModalForWindow; clear faultyproject only while REAPER is closed.
- A stale logs/bridge.lock from a killed instance stops the startup bridge. Remove it while REAPER is closed, then relaunch.
- ps pcpu on macOS is a lifetime average. Use top -l 2 for current CPU. Run FX when stopped kept 130 FX busy at about 140 percent idle; toggling it off (runallonstop=0) dropped to about 13 percent.
- save_project_as writes a copy without reliably rebinding the tab. save_project writes to the tab path; Main_openProject rebinds the tab. Verify the heartbeat project name and the saved path.
- The bridge MCP runs under Python 3.8.2 despite INSTALL.md asking for 3.10+. Gate changes need bridge_config.json edits plus reload_bridge, then restore every gate to false.
- The REAPER bridge loads through Scripts/__startup.lua. Heartbeat absence plus a modal dialog means REAPER is blocked, not that the install failed.
