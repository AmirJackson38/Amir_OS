# iMac music-library reorganization plan (proposed)

Date: 2026-12-18
Status: **Proposed design only — no iMac files moved, renamed, relinked, or deleted.**
Scope: the REAPER project library rooted at `/Users/owner/Documents/REAPER Media`, its existing referenced dependencies, and the related loose audio already inventoried.

## Decision gate

Do not begin renaming or moving iMac files until both conditions are met:

1. The owner attaches and identifies an independent DAS, and the second copy is created and checksum-verified.
2. The owner approves the naming review and the dry-run mapping generated from a fresh, REAPER-closed inventory.

At the latest check, REAPER was running on the iMac. It must be quit for the fresh baseline and for any migration.

## Verified starting facts

These facts come from the dated read-only assessment in `.amir-state/assessments/imac-media-2026-12-18/` and a live read-only iMac/Spectre check on 2026-12-18.

### Library and reference integrity

- `REAPER Media`: **30,269 files, 61.24 GiB**; **693 primary `.RPP`**, all directly in the library root; **2,347 `.rpp-bak`**; zero header/parse errors or resource-status/size conflicts in the assessment.
- The root contains 21,906 files (54,482,368,461 bytes). `Media/` holds 6,612 files / 10.40 GB. Library-wide totals include 13,038 WAV, 13,001 `.reapeaks` and 1,170 MP3 files.
- References: **6,321 unique reference memberships** (summed per project), resolving to **6,094 distinct paths: 5,677 existing and 417 missing**; the missing paths affect **189** projects. **504** projects have zero missing paths; priority bands are P1 **14**, P2 **146**, P3 **29**, P4 **504**.
- **658** projects have at least one existing reference; **35** have none existing (some are P1 loss cases). Parser evidence covers 6,322 raw reference entries: 5,435 relative-posix and 887 unix-absolute. Inventory location classes include **4,287** `[BASE]/(root)` entries and **1,154** `[BASE]/Media` entries. Relative paths are resolved from the project file's directory, so moving a `.RPP` alone can break its references.
- Existing-reference sharing is limited: **183 distinct existing assets** are referenced by more than one primary project; most existing targets have one primary owner. Backups independently reference **5,669 existing paths**, **71** not referenced by any primary.
- Preexisting loss is substantial: `~/Downloads` 212 missing paths across 129 projects, `~/Desktop` 107 across 41, `[BASE]/(root)` 42 across 29, `/Volumes/Macintosh HD` 21 across 16, `/Volumes/Macintosh HD - Data` 17 in one project, `/Volumes/Lexar` 8, `[BASE]/Media` 6, plus small remainder. Surplus matching-file leads exist for part of this loss; recovery is separate from migration and must not be represented as no-loss.
- Unreferenced material: **9,005 audio files / 34,437,964,520 bytes**; **68 audio files** are referenced only by backups. All **11 base ZIPs** passed CRC and are not referenced by a primary; preserve them. There are **13,001** cache files (~450 MB); cache is disposable only after verification, never during migration.
- Backup layout: **611** primary projects have an exact root-paired `.rpp-bak`; **82** do not. All backups together: 611 at root, 398 under `Auto-Save` including nested paths, 1,338 under `Backups/`.

### Filename facts

- Raw inventory: 211 stems have outer whitespace and 5 have repeated internal spaces (215 distinct names affected). Use raw filenames for identity; CSV-derived counts missed leading characters.
- Six additional portability flags after trimming: four colons, one trailing dot and one invisible control character (U+0010).
- Open `project-review.html` in the private assessment folder for 677 proposed paths and 16 naming holds. This snapshot covers project names only; media mapping and live validation are pending.
- **5** case/space-normalized collision groups exist (10 project files). These are not automatically duplicates or safe to merge; some have different track counts, timestamps and sizes.
- Credit markers overlap: 312 basenames contain a `prod`/`produced by` form, 27 an `ft`/`feat`/`featuring` form, 86 an `x`/`w`/`with` form, and **306 have none of these obvious markers**. Artist-versus-title order also varies. Names such as stage names, `x` collaborations and shorthand are not safe to infer automatically.
- Current longest basename is **77 UTF-8 bytes**. No maximum-length problem exists today.

### Storage and access

- iMac: `Amirs-iMac.local`, owner `owner`, macOS **10.15.7**. `/Applications/REAPER.app` exists; REAPER was running at check time.
- Volumes: boot root `/` is on APFS `SSD FAST DRIVE` (249.7 GB container, **16 GiB available**, 39% used) on external physical disk1. `/Volumes/Sonoma` is another APFS container on the same physical disk1. `/Volumes/Untitled` is the Apple_HFS partition on that same disk1 (116 GiB capacity, 96 GiB used, 21 GiB available).
- Internal disk0 is a 1 TB physical disk exposed as `Internal HD`; it is not a trusted destination. No second external physical disk was present at check. **There is no verified independent DAS or second copy.**
- Other inventoried roots contain media outside the library: Downloads (1,308 audio files, 7.29 GB), Desktop (68, 3.04 GB), Music (732, 6.07 GB), Dropbox (17, 0.37 GB), `/Volumes/Untitled` (198, 68.33 GB), plus small counts elsewhere. These are sources or dependencies, not backups. A full protection copy should account for the library, referenced external media, loose audio considered in scope, REAPER configuration, and manifest; plan capacity from actual live sizes rather than assuming a small destination.
- Local SSH works for read-only checks but does not survive reboot without the earlier owner-only persistence step. This plan does not change SSH.

### What was learned from Spectre

- `C:\Users\AMIRJ\Organized` contains top-level `Content` (Dropbox, OneDrive), `Downloads`, `Media` (3D Objects, Desktop, Music, Pictures, Videos), `Projects` (`project_name`, `source`/repos), `Temp`, and `Tools`; `migration.json` records moved items with count/hash fingerprints and retained original-view entries.
- The prior Spectre migration preserved compatibility junctions and verified fingerprints; owner-locked OneDrive files stayed in place and were copied rather than forced.
- Spectre's `Organized\Media\Music` currently exposes only a `Playlists` directory. There is **no existing Spectre song-project naming taxonomy to copy**. The transferable conventions are a clearly organized root, explicit inventories/fingerprints, reversible moves, and compatibility access where a live path changes.

## Proposed destination (for review; not applied)

Keep `/Users/owner/Documents/REAPER Media` as the library root. Check absolute paths, scripts and shortcuts individually: moving a file within the root can still break its old path.

```text
/Users/owner/Documents/REAPER Media/
  Projects/
    0-9/
    A/ ... Z/
    #/                       projects whose cleaned name does not start with a letter/digit
      <Canonical Project Name>/
        <Canonical Project Name>.RPP
        Media/               assets owned only by this project (relative names)
  Shared/
    Audio/                   assets referenced by more than one primary project
    External/                hash-verified imports from Downloads/Desktop/Music etc., if approved
    BackupOnly/               targets referenced only by an archived backup
  Inbox/
    Audio/                   unreferenced or not-yet-attributed audio and loose stems
    MIDI/
    Archives/                unpacks/review queue; original ZIPs stay archived
  Archive/
    ReaperBackups/           immutable historical .rpp-bak and old Auto-Save snapshots
    Caches/                  orphaned or regenerable .reapeaks, retained during holding period
    Originals/               manifest of preexisting unusual files that do not fit a category
  _Library/
    manifest.csv|json        private ownership/naming/path record
    reports/                 baseline, name-review sheets, recovery queues (private)
```

- Put every primary project in exactly one named folder; do not group by inferred genre, status, quality, or release state. Alphabetical buckets keep hundreds of projects browsable without inventing facts.
- Keep each project's own media beside it when it is used by only that primary project. Use `Shared/` for genuinely shared or backup-only targets rather than duplicating or hard-linking files.
- Loose material remains preserved but separated from projects. **No unreferenced/backup-only file is deleted, deduplicated or guessed into a project during migration.** Name-match suggestions stay review candidates in `_Library`.
- Existing song/stem folders are treated as unknown source material unless the reference graph or review proves a destination; do not flatten them wholesale.
- External dependencies that are present and referenced are **copied** into the library, hash-verified and relinked on the project; originals in Downloads/Desktop/Music/etc. remain untouched. Missing references stay recorded; recovery is a separate owner-approved pass.
- Archive filenames/paths remain traceable to originals. Historical backups are not silently rewritten. Restoring an archived backup uses a restore flow that copies it to a clean project folder and applies the same path mapping to the restored copy; the archived bytes never change.

## Naming contract (draft for owner review)

Use two layers; do not mix technical cleanup with guesses about credits.

### 1. Safe technical normalization

- Preserve the current title text and stage-name capitalization; do not auto-title-case or autocorrect names.
- Trim leading/trailing whitespace, collapse repeated spaces, remove accidental spaces before the extension, and standardize on `.RPP`.
- Review invalid characters, trailing dots/spaces and reserved device names. Check each replacement for new conflicts.
- Reject destination names over the approved UTF-8/Windows path budget. Proposal: basename ≤160 UTF-8 bytes and library-relative path ≤240 characters; the current 77-byte maximum gives ample margin.
- Case-insensitive, Unicode-normalized and whitespace-normalized collision checks are mandatory. The existing 5 collision groups go to manual review, get separate canonical labels/IDs if distinct, and are never overwritten or merged on faith.
- Every rename has a stable project ID derived from the original relative path, so later names/metadata can change without losing identity.

### 2. Reviewed semantic naming

Proposed canonical pattern, applied only after review:

```text
<Title> [<Version>] (feat. <Artist 1, Artist 2>) (prod. <Producer>).RPP
```

- Omit unused optional groups. Keep `Title` first so Finder alphabetical browsing follows song titles; use a reviewed `Version` only for real variants. Keep each distinct `.RPP` separate.
- Source credits only from an owner-reviewed mapping/glossary of artists, aliases, featured guests and producers. `306` projects without an obvious marker and ambiguous `x`/`w` names are review-required. Never turn a collaborator into a producer or split a multiword stage name without confirmation.
- Reserve only portable printable punctuation; keep apostrophes, ampersands, commas, parentheses and square brackets only after cross-platform tests. Avoid `/` and `:` in display names.
- This filename is for human browsing and search. The authoritative credits/status/key/date live in the private library manifest, and later metadata writes use REAPER render/project metadata. Do not encode all metadata in filenames.

## Migration phases and gates

### Phase 0 — plan and owner decisions (current)

- Approve the general layout, naming pattern, archive/inbox policy and acceptance criteria.
- Owner attaches/identifies the DAS. Verify its hardware identity, filesystem health and free capacity. The internal disk, APFS snapshots and another partition of the boot SSD are not independent backups.

### Phase 1 — verified backup (hard gate)

- Quit REAPER and checkpoint all present files. Inventory every in-scope source with path, size, mtime and SHA-256; include the library, relevant external dependencies, loose audio/inbox material, archives and REAPER configuration. Exclude nothing from the protection copy merely because it is unreferenced.
- Copy to the independent DAS without overwriting source; verify the copy against full checksums/manifest and restore-test a sample into a fresh directory. Record DAS identity and final free space.
- Do not mutate, delete, dedupe, or chmod any iMac source until this gate passes. Free space on the boot volume is only 16 GiB; do not create a full duplicate on that volume.

### Phase 2 — fresh baseline and dry-run mapping

- With REAPER closed, repeat the read-only inventory; report deltas from the 2026-12-18 assessment before proceeding.
- Produce a reviewable CSV/JSON mapping with: project ID, original path, normalized technical name, proposed semantic name (or `needs-review`), collision result, every reference disposition (present/missing, owner/shared/external), old and new target paths, planned operation, and expected SHA-256.
- Resolve the 6 portability cases and 5 collision groups. Leave unresolved items in place and show review samples before execution.
- Exercise the migration/rollback logic on a restored DAS copy first. Verify all static references there and open representative projects from the copy; do not count absolute paths that still point to the original as proof.

### Phase 3 — controlled migration (only after approval and successful rehearsal)

- Work with REAPER quit; do not modify files while it is running. Take a fresh hash checkpoint immediately before applying.
- Use same-volume atomic renames, a write-ahead journal and no-overwrite checks. Move assets into their final per-project/shared locations, rewrite only the path-bearing fields of primary `.RPP` files in a line-preserving, encoding-preserving way, and keep all other bytes intact. Rewrite relative references relative to the new project location; do not make every project absolute. For missing library-relative refs, translate the intended target consistently rather than leaving it relative to the old root.
- Handle every path-bearing RPP field discovered in the fresh baseline (at minimum `FILE`; audit render/output paths before touching them, and leave unrelated settings unchanged). Move paired `.reapeaks` caches with their media when safe; regenerate later if needed rather than treating cache absence as project loss.
- Move projects, backups, caches and inbox material in ordered groups. Move shared assets once; never overwrite an existing destination. Do not rewrite archived backups, do not copy source files to new duplicate locations except approved external imports, and never delete originals as part of relocation.
- Update `_Library` manifest and REAPER-compatible recent/project index separately if needed; do not alter global REAPER preferences in the migration transaction.

### Phase 4 — verification, holding period and rollout

- Run the acceptance suite below. If any relocation-caused failure exists, stop applying further groups and roll back the incomplete transaction from the journal and verified originals.
- Leave the library in place and archive material untouched for an owner-chosen holding period before any cleanup or deduplication. Preexisting missing-media repair is a separate task after the migration is accepted; it must not inflate success metrics.

## Acceptance criteria

1. **No loss or overwrite:** every original in scope appears exactly once by recorded hash in either its original or mapped destination; counts/bytes reconcile; no file deleted; every backup/archive hash unchanged; all destination collisions resolved before move.
2. **Project structure preserved:** every migrated `.RPP` still parses; track/item/region/marker and other non-path content matches baseline; only intended path fields differ; no unintended encoding/newline change.
3. **No new broken media:** all 504 previously clean projects resolve every reference from their new location. The 189 projects with preexisting missing targets have no new missing target: compare logical intended target IDs as well as existence, so a moved relative missing path is not mistaken for preservation. Any approved recovery improves the baseline with its own evidence.
4. **REAPER-level proof:** launch REAPER and batch-open the clean projects (automated opening must actually finish, not just queue); every previously clean project opens without a missing-file warning and with media online. For preexisting loss projects, verify the missing-file report matches baseline, not a new set of failures. On a representative sample across P1–P4, including max-track/complex and external-media cases, render a short section to a new scratch output and verify non-silent audio; never overwrite source renders.
5. **External and shared dependencies:** each imported external reference equals its source by hash; shared assets resolve from every referencing project; external originals untouched; backup-only and unreferenced files preserved; no silent dedupe or loss of ZIP contents.
6. **Historical recovery usable:** all 2,347 backup bytes remain unchanged; using the documented restore procedure on at least one representative archived backup produces a playable/verified restored project under the new mapping. Backups are not claimed to be directly runnable in their archive unchanged.
7. **Search/usability:** Finder/Spotlight search for canonical title, featured artist and producer terms finds the project folder/file; no unreviewed colliding canonical filenames; no Windows/macOS-invalid names or over-budget paths; every project has one primary `.RPP`; no duplicate project copies created.
8. **Rollback proof:** a failed trial on the restored copy rolls back to exact original hashes and opens; journal rollback of the live transaction is tested on the copy. During the holding period the DAS protection copy and rollback path stay intact.

## Rollback and retention

- Preserve the complete pre-migration hashes, originals and journal on the DAS, not only inside the library. Same-volume rename reversal plus restoring untouched original RPP bytes is the rollback mechanism; do not rely on deleting new files.
- If interrupted, stop; inspect the last committed journal group and actual on-disk state; resume only after proving no partial rewrite or collision. Never replay an uncertain step blindly.
- Cleanup, duplicate resolution, cache purge and media recovery are out of scope until acceptance and an explicit owner decision. The 417 missing paths are a baseline recovery problem, not permission to discard related projects.

## Owner actions / open review items

- Attach an independent DAS and provide its identity/capacity; verify the backup as above.
- Confirm the proposed folder layout and naming pattern. In particular, decide whether the reviewed producer/featured encoding is wanted in filenames now or after the metadata pass.
- Review the name/collision/credit worksheet when generated; supply authoritative artist/producer aliases and version labels. Automated suggestions are not facts.
- Quit REAPER on the iMac for the fresh baseline and migration window.

No file in `/Users/owner/Documents/REAPER Media` or `/Volumes/Untitled` was modified by this plan.
