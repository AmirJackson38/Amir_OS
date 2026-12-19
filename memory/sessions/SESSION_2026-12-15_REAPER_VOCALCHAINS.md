# SESSION 2026-12-15 — REAPER artist vocal chains (Spectre)

## Outcome
Four artist-inspired insert chains built and installed as muted reference tracks (indices 35–38) at the bottom of `Amir Jackson - Hip-Hop Pro Studio.rpp`, plus loadable `.RfxChain` exports. Template grew 322,003 → 387,611 bytes with all 34 original tracks byte-preserved (chunks appended before the project close). User tabs untouched.

## Chains (factory FX defaults; zenomod VU meter first on each, matching template tracks)
- **CHAIN - DRAKE (40)** — Auto-Tune Pro → Pro-Q 3 → PuigTec EQP1A → Pro-DS → CLA-2A → RVox. Warm/dry/rounded top.
- **CHAIN - FUTURE (Firkins)** — Auto-Tune Pro → Pro-Q 3 → Pro-DS → RCompressor → RVox → J37 → L1 limiter → MetaFlanger. Documented SOS chain.
- **CHAIN - TORY LANEZ** — Auto-Tune Pro → Clarity Vx → Pro-Q 3 → Pro-DS → CLA-76 → CLA-2A → Saturn 2. **Inferred** (no public documented technical chain).
- **CHAIN - RODDY RICCH** — Auto-Tune Pro → Pro-Q 3 → Pro-DS → Pro-C 2 → RVox → L3 MultiMaximizer.
  Tube-Tech CL 1B is **not installed** (only Tube-Tech Classic Channel mk II); Pro-C 2 stands in as transparent glue, limiter last.

## Evidence
- Probe batch 18/18 (all `VST3:` names resolve); build batch 36/36; tracks muted.
- `.RfxChain` exports in `C:\Users\AMIRJ\AppData\Roaming\REAPER\FXChains\`: `VC - Drake (40)` 16,551 B; `VC - Future (Firkins)` 13,764 B; `VC - Tory Lanez` 22,971 B; `VC - Roddy Ricch` 8,136 B.
- Scratch proof RPP: `tools\reaper-daemon\outbox\vocalchains_build_20261215.rpp` (73,940 B).
- Template SHA256: before `5B6428BBCECDBCE4E3411BF66A3F1F8E681A263380D1F6E7C86D9A75EF18C21B`; after `54DE43E1A3101C7BF2BD906E59D9FB3DBB85279784CB06722897E8553518E636`. Backup `Amir Jackson - Hip-Hop Pro Studio.rpp.bak-20261215-vocalchains` hash == before-hash.
- Live-load proof: `run_action 40859` loaded merged template; `get_context` showed 38 tracks + master, CHAIN tracks 35–38 muted, FX counts 7/9/8/7 in approved order; tab closed clean; active `Untitled` back to 34 tracks.
- Gates cycled only `allow_project_save` (script/audio stayed off), then restored; `bridge_config.json` all false; probes returned `SCRIPT_BLOCKED` and `SAVE_BLOCKED`; no probe file written; bridge CONNECTED.
- Lesson: bridge `save_project_as` (Main_SaveProjectEx opts 8) writes the file but leaves the tab `[unsaved project]`/dirty — closing prompted `REAPER Query`; answered `&No` via Session-1 click helper (artifacts were already on disk).

## Uncertainty
- FX internals are factory defaults by design (no brittle param automation). Dial on first use: Auto-Tune key/retune per song; Future EQ (HP 129 Hz, −2 dB @500 Hz, +2 dB shelf >5.2 kHz); MetaFlanger mix low; L1/L3 thresholds; Clarity Vx amount; RVox comp amount.
- Time FX/throws (plate, slap, 1/4 delay) intentionally **not** in the inserts — use template `FX PLATE`/`FX HALL`/`FX 1/4 DELAY`/`FX 1/8 THROW` returns with sends.
- SoundToys install on Spectre is x86-only (unusable in REAPER x64); substitutions used instead.
- FLAC/MP3 render tags remain configured-but-untested (unchanged, out of scope).

## Next action
New projects from the template include the four muted `CHAIN - *` tracks at indices 35–38; unmute/solo to audition, or drag a `VC - *.RfxChain` onto any vocal track. Rollback: copy `.bak-20261215-vocalchains` over the template.

## Completion note
Verified end-to-end on 2026-12-15: live-load `get_context` listed CHAIN tracks 35–38 muted with FX 7/9/8/7 (incl. zenomod meter); gates restored all-false with `SCRIPT_BLOCKED`/`SAVE_BLOCKED` probes and bridge CONNECTED. Checkpoint `reaper-vocalchains-20261215` closed at this revision.

## Handoff — session restart (user asked to restart; resume from here)
State is clean: template has the 4 muted CHAIN tracks (35–38) + `VC - *.RfxChain` exports; bridge gates all OFF/locked; checkpoint closed. User was given 10 prioritized improvements; agreed next candidates (not yet started):
1. **Dial in the four chains** — apply researched settings (Future EQ HP129/−2@500/+2 shelf>5.2k, Drake warmth via PuigTec, Roddy RVox heavy + L3 threshold, Tory brightness/Clarity Vx amount), set Auto-Tune key/retune per song, MetaFlanger mix low; add sends to template `FX PLATE`/`FX HALL`/`FX 1/4 DELAY`/`FX 1/8 THROW` returns for throws.
2. **Prove FLAC/MP3 metadata render** — configured but untested (WAV proven); run one gate-cycled test render (audio-writes gate on, then off) before next release.
Other offered ideas (later): dual Record/Mix FX presets per vocal track; comping lane defaults; reference-track A/B slot; mix snapshot diffs per revision; LUFS target render presets (-14 streaming / louder club, TP -1.0); one-click print pack (full+acapella+instrumental); auto-backup on save + dated template versions; Obsidian post-session checklist.
Resume prompt for user: "continue with #1 dial in chains" or "#2 render proof" (or pick another number).
