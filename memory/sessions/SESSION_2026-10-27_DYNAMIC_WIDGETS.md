# Dynamic Widgets Upgrade (Time & Headlines, Weather & Landscapes) — 2026-10-27

- Task: Upgrade the Time & Headlines and Weather & Landscapes widgets hosted by `lab-observatory` on Alarm Pi (`http://192.168.0.103:7576`) and embedded into Homarr (`http://192.168.0.103:7575/boards/homelab`). Requirements: dynamic live headlines with article images/auto-cycle, live Houston weather default, weather condition landscapes, and ambient CSS atmospheric animations.
- Outcome: Completed and verified. Both widgets updated on Alarm Pi with live endpoints, condition assets, RSS headline parser, and particle effects.
- Observed evidence:
  1. Condition landscapes: Curated and downloaded 8 weather landscapes (`clear-day.jpg`, `clear-night.jpg`, `clouds-day.jpg`, `clouds-night.jpg`, `rain.jpg`, `thunder.jpg`, `snow.jpg`, `fog.jpg`) to `/home/alarm/homelab-dashboard/landscapes/` on Alarm Pi (772KB total). Verified static serving via `/landscapes/:file` returning HTTP 200 image/jpeg.
  2. Headlines RSS engine: Updated `server.mjs` on Alarm Pi with an RSS XML parser extracting article images from `media:content` and `media:thumbnail` across Ars Technica and BBC News. Cached with 15-minute background refresh. `/api/headlines` verified returning 18 items with article thumbnails.
  3. Time & Headlines widget (`/?view=clock`): Large digital clock, date, live headline card displaying source badge, publication date, title, thumbnail, and matching scene backdrop. Controls include previous/next buttons, 15-second auto-cycle toggle, and manual refresh. Verified rendering via headless Edge DOM dump.
  4. Weather & Landscapes widget (`/?view=weather`): Defaults to Houston, TX (`lat: 29.9899, lon: -95.5202`) with interactive search box for any global city via Open-Meteo geocoding. Displays current temperature, feels-like, WMO condition badge, humidity, wind speed, precipitation, and 3-day forecast. Background landscape dynamically switches based on WMO weather code and day/night state. Live CSS particle atmospheric animation generates rain streaks, lightning flash, falling snowflakes, sun glow, or fog layers. Verified rendering via headless Edge DOM dump.
  5. Homarr integration: SQLite items `c6492de5e0c74ae39e8adb3` (`/?view=clock`) and `c28d194e634f3030ee005e5` (`/?view=weather`) load seamlessly with zero cross-origin issues on port 7576.
  6. Interruption recovery: When rate limited after deploying frontend assets, task checkpoint `dynamic-widgets-upgrade-20261027` preserved exact state; resumed and verified without duplicate or destructive writes.
- Multi-category feeds & weather contrast follow-up (2026-10-27 v2):
  1. Weather background bug diagnosed & fixed:
     - `clouds-night.jpg` was an almost pure black starry image (51KB), which combined with heavy 0.38 opacity and dark gradients caused the background to disappear into complete blackness. Replaced with high-contrast, luminous moonlit cloudscape (`photo-1534447677768-be436bb09401`, 58KB).
     - Adjusted `.backdrop-img` CSS opacity from 0.38 to 0.68, brightness to 0.95, and softened gradient overlay to `linear-gradient(to top, rgba(4,8,5,0.88) 0%, rgba(4,8,5,0.45) 50%, rgba(4,8,5,0.2) 100%)`. Added text shadows across all weather metrics, temperatures, and badges to ensure high readability.
     - Added `localStorage` caching of last condition and image preloading in `weather()` so page loads without flashing daytime clouds.
  2. Multi-category headlines expansion:
     - Added 15 curated RSS feeds with automatic thumbnail extraction via `media:content`, `media:thumbnail`, `enclosure`, and embedded `img`:
       - Tech/IT: Ars Technica, The Verge, BBC Technology (12 items)
       - LA Rams: Turf Show Times / SB Nation (4 items, dedicated)
       - Philadelphia 76ers: Liberty Ballers / SB Nation (4 items, dedicated)
       - Sports: Yahoo Sports NFL, Yahoo Sports NBA, Yahoo Sports MLB (Baseball), Yahoo Sports CFB (College Football), CBS Sports CBB (College Basketball), Yahoo Sports WNBA (23 items; strictly no hockey)
       - Movies: SlashFilm, Variety (8 items)
       - Gaming & Xbox Series X: Pure Xbox (dedicated Xbox Series X news/reviews), GameSpot (8 items)
     - Total: 59 verified headlines with real article images.
     - Added category navigation pill bar (`[ALL]`, `[RAMS]`, `[76ERS]`, `[TECH]`, `[SPORTS]`, `[XBOX/GAMES]`, `[MOVIES]`) with custom category badge styling, instant client-side filtering, and auto-cycling.
  3. Verification: Edge headless DOM dumps confirmed `cat-bar` with active category selection, 1/59 counter, and weather view displaying Houston, TX with `clouds-night.jpg` backdrop and drifting fog particle layer.
- Mission Control & Flight Deck visual upgrades (2026-10-27 v3):
  1. Headlines Widget HUD & Hotkeys:
     - Phosphor-green 15-second countdown progress bar dynamically scaling down across each cycle.
     - Terminal hotkey support: `Space` (pause/resume), `←`/`→` or `h`/`l` (navigate stories), `p`/`Esc` (open/close peek drawer), `r` (reload), and numeric keys `1`-`7` (instant category switching).
     - In-dashboard slide-over peek reader (`[p]`) with source badge, title, summary, and direct link.
     - `[⚡ FRESH]` neon pulse badge for articles published within the last 60 minutes.
  2. Weather Widget Celestial Arc & Radar Loop:
     - Real-time celestial solar / lunar path arc (`<svg viewBox="0 0 90 28">`) calculating sunrise/sunset from Open-Meteo and positioning a glowing orb along a quadratic Bezier curve (`cx`, `cy`) matching day/night progress.
     - Live Doppler radar layer toggle (`[🛰 RADAR]`) integrating RainViewer's free public open radar feed (`/api/radar`) with animated 6-frame loop centered on Houston coordinates.
     - Real-time wind vector compass arrow dynamically rotating to Open-Meteo wind direction (`wind_direction_10m`).
     - Severe weather warning ticker (`/api/alerts`) hooked into NOAA / NWS API for Harris County/Houston.
  3. Camera Hub Matrix View:
     - 7-cam security matrix grid toggle (`[▦ MATRIX]` button or hotkey `m`) displaying all 7 Blink snapshots simultaneously in a high-density security grid.
     - Single-cam click-to-zoom: clicking any cell in matrix mode smoothly jumps to that camera in full view.
     - Timestamp age decay: pills color-coded green (`<5m`), yellow (`15m`), or red (`>30m`).
     - CRT scanline grid styling and keyboard navigation (`h`/`l`/arrows/numbers `1`-`7`).
  4. Homelab Flight Deck Micro-Telemetry Strip:
     - Lightweight endpoint `/api/vitals` reading directly from `/sys/class/thermal/thermal_zone0/temp`, `/proc/meminfo`, `/proc/loadavg`, `/proc/uptime`, and live Docker socket on Alarm Pi.
     - Compact HUD bar rendered across all widgets (`clock`, `weather`, `network`):
       - 🌡 CPU Temperature with visual mini-meter (e.g. `35°C [||||....]`)
       - 🧠 RAM Utilization with capacity meter (e.g. `1.6 / 3.7 GB (45%) [||||||..]`)
       - ⚡ Docker Container Health status (e.g. `20/24 UP`)
       - ⏱ Load Average (e.g. `L: 0.86`)
  5. ESPN Game Day Alerts:
     - Live endpoint `/api/gameday` querying official ESPN public schedules for LA Rams (`teamId: 14`) and Philadelphia 76ers (`teamId: 20`).
     - Category pills decorated with `[⚡ TODAY]` or `[⚡ TMRW]` badges; matchup alert banner renders when viewing Rams or 76ers (or on game day in ALL).
- Seasonal / Holiday Calendar & Obsidian Study Tracker Integration & Homarr Title Cleanup (2026-10-27 v4):
  1. Obsidian Vault Study Calendar Sync:
     - Created `tools/sync_obsidian_study_calendar.mjs` to scan Amir's Obsidian Vault (`C:/Users/Admin/Documents/Amir's Obsidian Vault`), recursively parsing markdown frontmatter (`date`, `study_minutes`) and extracting study history.
     - Generated and synced `deploy/homeassistant/vault_study_data.json` to Alarm Pi (`/home/alarm/homelab-dashboard/vault_study_data.json`).
     - Added endpoint `/api/calendar/study` in `server_observatory.mjs` (`server.mjs` on Alarm Pi), serving aggregated study metrics: verified via `curl` returning 4.7h total study time across 169 notes, with daily study minutes and note summaries.
  2. Seasonal & Holiday Calendar Widget (`/?view=calendar`):
     - Implemented dynamic `calendar()` view in `app_observatory.js` and styling in `style_observatory.css`.
     - Built dynamic seasonal theme engine detecting season & holidays (Halloween embers in late October, Thanksgiving, Christmas snowfall, New Year, Valentine's, Spring blossoms, etc.).
     - Built canvas atmospheric particle animation (glowing orange Halloween embers floating upwards).
     - Integrated interactive Obsidian study day badges (`35m`, `45m`, `50m`, `150m`, and `📝` notes badges), highlighting active study days and displaying notes studied upon inspection.
     - Integrated live Flight Deck micro-telemetry strip across the calendar top HUD.
     - Verified rendering via headless Edge DOM dump: calendar grid correctly rendered with seasonal badge `🎃 HALLOWEEN`, today indicator, holiday on 31st, and active study badges.
  3. Homarr Integration & Gray Title Header Elimination:
     - Replaced default Homarr calendar item with custom iframe widget pointing to `http://192.168.0.103:7576/?view=calendar` (SQLite item `cb360b168db508f794e3db7`).
     - Removed unwanted gray top-left corner title headers across custom iframe widgets:
       - Cleared the `title` field in `advanced_options` JSON for Time & Headlines, Weather & Landscapes, Blink Security Monitor, and Calendar in Homarr's SQLite database (`/appdata/db/db.sqlite`).
       - Injected custom board CSS rules (`.mantine-Card-cardHeader { display: none !important; }` and empty header rules) into Homarr board configuration.
     - Verified via Homarr SSR HTML: all four iframe widgets embedded cleanly, titles cleared from SSR markup, and gray header cards removed.
- In-Dashboard Cascades, Radar County Outlines, Weather Overlap Fix & Sports Badge Deduplication (2026-10-27 v5):
  1. Radar US County Outlines Integration:
     - Root cause: RainViewer radar tiles provide pure Doppler reflectivity without geographic administrative boundaries.
     - Solution: Integrated transparent XYZ county boundary overlay tiles from the Iowa Environmental Mesonet (IEM `tile.py/1.0.0/uscounties/6/{x}/{y}.png`) matched to dynamic location coordinates (`saved.lat`, `saved.lon`).
     - Added `.radar-counties-layer` in `app_observatory.js` and `style_observatory.css` with screen blend mode and neon contrast cyan glow (`filter: drop-shadow(0 0 1px rgba(0, 242, 254, 0.75))`). Active when toggling `[🛰 RADAR]`.
  2. Weather Widget Top-Right Header Overlap Resolution:
     - Root cause: `.celestial-box` was positioned absolutely at `top: 8px; right: 10px`, directly colliding with the eyebrow control buttons (`[🛰 RADAR]` and `[📍 CITY]`).
     - Solution: Moved the celestial solar/lunar arc inside `.weather-hero` alongside the temperature and condition badges as a flex row with `justify-content: space-between`. Eyebrow buttons now have unhindered dedicated space; zero overlap across all screen widths.
  3. Sports Gameday Badge Deduplication & Condensed Pill:
     - Root cause: `checkGameDay()` appended `.gameday-badge` elements to team category pills on every background poll without clearing previous elements, causing duplicate `⚡ TMRW` badges on the 76ers pill.
     - Solution: Refactored `checkGameDay()` to remove existing `.gameday-badge` nodes before appending, and set detailed game matchup details directly into the pill `title` tooltip attribute. Exactly one condensed badge displays per team.
  4. Obsidian Deep-Linking & In-Dashboard Cascading Cards:
     - Enhanced `tools/sync_obsidian_study_calendar.mjs` to extract relative file paths for session trackers (`file`) and daily notes (`dailyNote`), plus an array of all active vault notes created or tagged for each date.
     - Enhanced `openDayDrawer()` in `app_observatory.js` to render cascading glassmorphic cards:
       - Session cards include direct deep-link buttons (`obsidian://open?vault=Amir's%20Obsidian%20Vault&file=...`) opening the exact note in Obsidian on Windows.
       - Daily notes include `[📖 Open Daily Note in Obsidian ↗]`.
       - Non-study days offer `[+ Create Daily Note in Obsidian ↗]` (`obsidian://new?vault=...`).
       - Vault notes recorded on that date render as an interactive capsule grid.
  5. Deployment & Verification:
     - Re-ran sync script and deployed updated `app.js` and `style.css` to Alarm Pi via `scp`. Verified live serving on `http://192.168.0.103:7576`.
     - Verified via headless Edge DOM dumps: single 76ers pill, weather hero flex row with celestial arc, radar counties layer element, and Obsidian study links in drawer.
- Seasonal Holiday Themes, Corner Effects, Top Dual-Pi Ticker Bar & Homarr Header Elimination (2026-10-28 v6):
  1. Homarr Widget Corner Title Header Elimination:
     - Root cause: Native Homarr widgets (`dockerContainers`, `downloads` / transmission, `mediaReleases`) rendered gray corner headers because board CSS was previously scoped only to `:has(iframe)`.
     - Solution: Cleared `title` in SQLite `item.advanced_options` for `dockerContainers` (`c82027c559b7243421da5e2`), `downloads` (`c52fc8b4448b6371fc149d5`), and `mediaReleases` (`ccc3691486d0033a974e334`). Updated board custom CSS in `board` table (`rlptthczrpz02dpxvlq9wor6`) to globally suppress `[class*="containerHeader"]`, `[class*="containerLabel"]`, and `.mantine-Card-cardHeader`.
     - Restarted Homarr and verified all widget headers removed.
  2. Dual-Node Telemetry Backend & Docker Restart API:
     - Updated `deploy/homeassistant/server_observatory.mjs` (and deployed to Alarm Pi `/home/alarm/homelab-dashboard/server.mjs`).
     - `/api/vitals` endpoint upgraded to aggregate both Alarm Pi metrics (CPU temp, RAM, load, Docker container status) and live TARS Pi metrics (`http://192.168.0.104:8080/health`).
     - Added endpoint `/api/docker/restart?name=<container>` communicating via `/var/run/docker.sock` to restart containers with safe timeouts and error handling. Verified via curl returning live dual telemetry.
  3. Duplicate Flight Deck Removal & Dedicated Top Ticker Bar:
     - Removed redundant `flightDeck` micro-strips from `clock()`, `weather()`, and `calendar()` views.
     - Implemented dedicated horizontal Mission Control Ticker view (`/?view=ticker`) rendering:
       - Alarm Pi node: 🌡 CPU Temp meter, 🧠 RAM utilization meter, ⏱ Load avg, and interactive Docker container health badge (`[⚡ 20/24 UP ▾]`).
       - TARS Pi node: 🟢 Status dot (ONLINE), ⏱ Host uptime, ⚡ Monitored services (6/6), 🛡 Active alerts (0), and Git commit hash (`#ad3f6f5`).
       - Live polling pulse (`● LIVE`).
     - Built slide-over Docker Container Manager drawer: lists all 24 containers on Alarm Pi with live status badges (`is-up` / `is-down`), image paths, and interactive `[🔄 RESTART]` buttons providing real-time feedback (`Restarting...` -> `✓ Restarted`). Supports `Esc` and hotkey `d`.
     - Embedded ticker widget into Homarr dashboard at top row (y=0, width=10, height=1 on desktop; y=0, width=3, height=1 on mobile) and shifted existing item layouts down by 1. Verified in Homarr SSR JSON.
  4. Calendar Seasonal Themes & SVG Corner Decorations:
     - Expanded `SEASONS` engine to support 14 distinct seasons and holidays:
       - 🎃 Halloween (Oct 10 – Nov 3): Floating embers, SVG spider webs in top corners with dangling spider.
       - 🦃 Thanksgiving & Fall (Nov 4 – Nov 30): Falling autumn leaves, corner leaves clusters with turkey badge.
       - 🎄 Christmas & Holidays (Dec 1 – Jan 6): Falling snow, hanging Christmas lights garland with glowing multi-color bulbs, stockings.
       - 🎉 New Year (Dec 29 – Jan 3): Fireworks burst particles, sparkle corner stars.
       - 🕊️ MLK Day (Jan 15 – Jan 22): Dove & star accents.
       - 💖 Valentines (Feb 10 – Feb 18): Floating hearts animation & heart corner badges.
       - 🌸 Spring (Mar – May): Cherry blossom drifting petals.
       - ✊🏾 Juneteenth (Jun 16 – Jun 22): Pan-African tribute & stars.
       - 🎆 4th of July (Jul 1 – Jul 7): Fireworks burst animation & stars.
       - 👑 Amir's Birthday (Jul 12 – Jul 16): Party confetti animation, crown corner decorations, holiday tag on Jul 14 (`👑🎂 AMIR'S BDAY`).
       - 💎 Amir's Wife's Birthday (Sep 7 – Sep 11): Glistening sparkles animation, diamond corner decorations, holiday tag on Sep 9 (`💎🎂 WIFE'S BDAY`).
       - General Summer & Winter fallbacks.
     - Integrated `createCornerDecorations()` and atmospheric particle builders (`hearts`, `fireworks`, `confetti`, `sparkles`).
  5. Deployment & Verification:
     - Deployed updated `app.js` and `style.css` to Alarm Pi via `scp`.
     - Verified live endpoints via curl and headless Edge DOM dumps: ticker view operational on `/?view=ticker`, calendar view rendering Halloween cobwebs without duplicate flight deck, and Homarr dashboard embedding ticker seamlessly under the search bar.
- Uncertainty: Docker restart requires the `lab-observatory` container to maintain access to `/var/run/docker.sock`; external TARS queries depend on LAN connectivity to `192.168.0.104`.
- Next action: Review ticker and holiday animations with Amir; explore Google Calendar sync or monitoring stack.
