# Homarr Transmission widget recovery — 2026-10-20

## Task and outcome
- User reported missing downloads and bottom Transmission icon after previous troubleshooting.
- Repaired live Alarm Pi (`alarm@192.168.0.103`) Homarr configuration via SSH and Docker. Existing user layout preserved.
- Live DB had downloads item `c52fc8b4448b6371fc149d5` but no Transmission integration/link, and app card referenced missing app `c9c6ec7955f4687d7b8dcf1`.
- Restored only that app, integration `ccb3939348cc6720a62407d`, its two encrypted secrets, and downloads association from `/mnt/storage/services/homarr/appdata/db/db.sqlite.before-title-1792485557`.
- Created consistent pre-repair backup `/mnt/storage/services/homarr/appdata/db/db.sqlite.before-widget-recovery-1792518189134` using SQLite backup API. Transaction committed; Homarr restarted once after recovery.

## Evidence
- Before mutation, authenticated Transmission RPC from Homarr container returned success with two complete, seeding torrents.
- At 17:44 UTC, actual Homarr `widget.downloads.getJobsAndStatuses` tRPC query returned Transmission with both torrents, progress 1, state seeding, and live transfer status.
- Restored transmission.svg CDN URL returned HTTP 200/image/svg+xml.
- SQLite quick_check: ok; foreign_key_check: no violations; invalid item JSON: 0; orphan app cards: 0.
- Previously targeted unrelated TARS app item retains original appId/openInNewTab/showTitle options; no embedUrl corruption observed.
- Repo HEAD checked: cf29a6a. Existing modifications to AGENTS.md, network docs, session log, staging intent, and untracked October 19 session were preserved.

## Uncertainty and next action
- Browser rendering not directly observed; user should refresh the board to load restored records.
- Exact actor/time that deleted Transmission records is not established. No evidence here of lost torrent data.
- This repair does not substantiate earlier claims that DeepSeek bridge removal was complete, that Homarr lag was solved, or that an HTTP Upgrade Required page was a successful Transmission login.
- If further issues are reported, inspect the current live endpoint and browser symptom before changing configuration. Do not replay old migrations or overwrite the full database.
