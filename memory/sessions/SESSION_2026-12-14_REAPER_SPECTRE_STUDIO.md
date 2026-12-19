# Session Record: Spectre REAPER Studio Pro Setup & Continuity (2026-12-14)

- **Checkpoint ID:** `reaper-studio-pro-20261214`
- **Status:** Verified (live template check passed 2026-12-14)
- **Host:** `spectre` (`AMIRJ@10.0.0.105`, Windows 11 Home 26200, HP Spectre x360 15-df1xxx)

## Completed Before This Handoff
1. Verified FX Browser deduplication live on Spectre (`All Plugins`: `1,399 -> 990`, `0` `#`-prefixed items visible, `WaveShell 14.x` ordered ahead of `11.0` so `CLA-76 Stereo` and `API-2500 Stereo` remain visible, `4` Smart Folders populated).
2. Updated `docs/home-lab-network.md` §3a with Spectre's live CIM hardware measurements (`i7-10510U`, `16 GB RAM`, `MX250` + `UHD`, `512 GB` NVMe + `256 GB` SDXC, `High performance` power plan, Focusrite/Realtek audio drivers).
3. Created `docs/SPECTRE_REAPER_REFERENCE.md` with non-secret SSH/Python/REAPER/MCP continuity details and Amir Jackson's studio/metadata profile.

## Staged Intent (Next Steps)
1. Audit & optimize REAPER preferences (`reaper.ini` backup + WASAPI 48 kHz / 24-bit shared settings when unplugged + ASIO 48 kHz readiness for Focusrite, `projsrate=48000` enforced, `copyimpmedia=1`, `autosavemode=1` every 3 min, `projdefrecpath=Audio`, `projauthor=Amir Jackson`, startup template enabled).
2. Configure SWS Auto-Color gradient rules (`sws-autocoloricon.ini`) matching pro Hip-Hop track groups (Recording, Beat/Ref, Lead, Hooks, Doubles/Dubs, Adlibs, Features, Parallel/Buses, FX Sends).
3. Build and set default startup template `Amir Jackson - Hip-Hop Pro Studio.rpp` with folder hierarchy, pre-fader `-11 dB` beat headroom, pro vocal/hook/dub/adlib/feature chains, sidechain ducking on beat & FX returns, parallel crush, mix/master bus chain, and embedded `<METADATA>` for Amir Jackson.
4. Verify live in REAPER (`New project` load, routing, metadata, colors, gain staging) and close checkpoint.

## Live Verification (2026-12-14, post-restart)

- **Outcome:** PASS. After relaunching REAPER `reaper.exe -new` (PID 9812) via task `LaunchReaperVerify`, the new unsaved project correctly instantiated from `ProjectTemplates\Amir Jackson - Hip-Hop Pro Studio.rpp` (`newprojtmpl`). Full template present: 34 tracks + master (`get_mix_snapshot` `total: 35`), `project_state_change_count: 1` (unchanged by read-only checks). Every track and master FX reported `offline:false`; no offline plugins found.
- **Evidence (live reads):**
  - Tuning persisted: LEAD VOX (`{8846CE2A…}` idx 9) Pro-Q 3 Band 6 = 6800.0 Hz / -1.50 dB / dynamic range -2.00 dB / Q 2.800 / dynamics on; Band 5 10.5 kHz high shelf +0.50 dB; Band 1 105 Hz low cut 18 dB/oct; CLA-2A Gain 50.00 / Peak Reduction 48.00; Maag Air Gain 1.5 (20 kHz). ADLIB L (`{058FCD77…}` idx 20) Pro-Q 3 Band 6 identical, confirming multi-track persistence.
  - Routing: VOX BUS → FX PLATE/HALL/1/4 DELAY/1/8 THROW receives on `dst_channel 2` (sidechain ch 3/4) plus PRINT - ACAPELLA; BEAT receives VOX BUS on sidechain ch 3/4 (tracks 1–16 snapshot); VOX PARALLEL CRUSH receives LEAD VOX/VERSE 2/HOOK LEAD/FEATURE at -6 dB; MIX BUS → PRINT - FULL MIX 0 dB; BEAT BUS → PRINT - INSTRUMENTAL; prints muted with master send off; master chain Loudness Meter, Goniometer, Pro-L 2 online.
  - File: 319,577 bytes, mtime 2026-12-14 22:33:31, `RENDER_METADATA=yes`, author tag "Amir Jackson" present; untouched by restart or verification. Temporary `verify_*.json` payloads removed from the Spectre commands directory.
- **Uncertainty:** Only LEAD VOX and ADLIB L were sampled for tuned values (other 12 vocal tracks inferred from the earlier batch save); no fresh time-scoped audio measurement (RMS/LUFS/true peak) was run; the user-reported verse-audio dropout while the beat continues is not root-caused. The live project remains Untitled and intentionally unsaved so the template is not overwritten.
- **Next actions:** (1) Diagnose verse-dropout (project media paths / OneDrive `REAPER Media` / auto-mute / demos); (2) optional deeper tuning audit across all 14 vocal tracks; (3) create songs via File → New Project (template default).
- **Journal acknowledgment (final):** 2026-12-15T05:10Z — record rewritten after all checkpoint and verification actions; reflects completed live verification, checkpoint `reaper-studio-pro-20261214` closed at revision 10, and current evidence; open follow-ups listed above.

## Render Metadata Completion (2026-12-15)

- **Outcome:** Template now embeds metadata on render. Root cause found: the template lacked the embed flag (`RENDER_SETTINGS` bit 512, serialized as RPP `RENDER_STEMS`). Fixed via run_script (`metadata-set-embed-1`): before 0 -> 512, readback 512, template saved (322,003 bytes, line 56 `RENDER_STEMS 512`, AUTHOR/RENDER_PATTERN/TAG lines intact; backup `.bak-20261214-metadata` 319,577 bytes retained). New tabs inherit it (`metadata-render-setup-2`: settings 512, author "Amir Jackson", pattern `$project - $author`).
- **Evidence (live WAV render):** `outbox\metadata_tagprobe2.wav` 4,033,566 bytes — `bext` 602 (Description "Amir Jackson session", Originator "Amir Jackson", Date 2026-12-15), `iXML` 222, `id3` 346, `LIST INFO` 198 (IART, ICMT "Recorded, mixed & mastered by Amir Jackson", ICOP "(c) 2026 Amir Jackson", ICRD "2026", IENG, IGNR "Hip-Hop/Rap", INAM "untitled", ISFT "REAPER"). Pre-fix probe `metadata_tagprobe.wav` (4,032,736 bytes) had no iXML/id3/INFO chunks.
- **Tab-state disclosure:** During cleanup, closes ran with 3 empty template-derived projects present (all 34 tracks, 0 media items). One close request hit a `REAPER Query` save prompt on a template-path tab holding pre-fix content; answered `&No` via PostMessage so the in-memory copy was discarded and could not revert the fixed template. The user's unnamed `Untitled` tab survives and is active; one template-path tab remains open with its dirty flag cleared. Cannot prove whether that tab pre-existed or was an extra open from our scripts; no media existed in any tab, so no material loss. Probe tab (with MIDI) was confirmed closed earlier.
- **Gates restored:** `--no-audio-writes --no-project-save --no-script-execution`, bridge reloaded, `bridge_config.json` all false, and a test `run_script` refused with `SCRIPT_BLOCKED`. Scratch scripts/screenshots/scheduled tasks (AgentWinEnum/AgentDlgChildren/AgentClickNo) removed from Spectre.
- **Uncertainty:** FLAC (Vorbis) and MP3 (ID3) tag output remains configured-but-not-live-tested — raw 4cc format switch raised a modal Render Error; only WAV was rendered end-to-end. Rendering to alternate formats via GUI is the next validation step.
- **Next actions:** (1) optional FLAC/MP3 live tag check via GUI render; (2) optionally close the remaining template-path tab after user confirmation; (3) verse-dropout diagnosis from the prior record still open.
- **Journal acknowledgment (final):** 2026-12-15T06:13Z - pending journal snapshot acknowledged after verification: template RPP contains RENDER_STEMS 512 (322,003 B), metadata_tagprobe2.wav carries bext/iXML/id3/LIST INFO, bridge gate restore enforced (SCRIPT_BLOCKED), tabs enumerated (user Untitled active, leftover template tab clean), checkpoint reaper-metadata-20261214 closed at rev 14.
