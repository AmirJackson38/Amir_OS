# Homarr & Lab Observatory: Dynamic Ticker, Theming & Topology Plan

**Document Version:** 1.0  
**Date:** November 14, 2026  
**Status:** Complete & Live Verified  

---

## 1. Executive Summary & Requirements Breakdown

This plan defines the end-to-end upgrade for the Amir OS Homarr Dashboard (`http://192.168.0.103:7575/boards/homelab`) and Lab Observatory service (`http://192.168.0.103:7576`).

```
+----------------------------------------------------------------------------------------------------+
| TOP ROW: DYNAMIC SPORTS TICKER TAPE (w: 10, h: 1)                                                  |
| [ LEGEND: * TARS (104)  * ALARM (103)  * INFRA ] <--- [ SMOOTH SCROLLING MULTI-FEED TICKER TAPE ] |
+----------------------------------+----------------------------------+------------------------------+
| CLOCK (w: 3, h: 2)               | WEATHER FORECAST (w: 4, h: 2)    | CALENDAR & STUDY (w: 3, h: 2)|
| Retro digital / Observatory      | Clean vector, no CRT overscan    | Auto-season (Thanksgiving)   |
+----------------------------------+----------------------------------+------------------------------+
| TERMINAL HUD (w: 3, h: 2)        | LIVE CAMERAS (w: 4, h: 2)        | ALARM DOCKER (w: 3, h: 2)    |
| Web ttyd SSH (Alarm: Violet)     | HA Blink stills (TARS: Cyan)     | Live containers (Violet)     |
+----------------------------------+----------------------------------+------------------------------+
| DOWNLOADS (w: 4, h: 2)           | MEDIA RELEASES (w: 6, h: 2)                                     |
| Transmission (Alarm: Violet)     | Radarr / Prowlarr (Alarm: Violet)                               |
+----------------------------------------------------------------------------------------------------+
| APP CARDS SECTION (Organized by Node, Color-Coded)                                                 |
| [ TARS PI (Cyan) - 6 apps ]  [ ALARM PI (Violet) - 10 apps ]  [ INFRASTRUCTURE (Amber) - 5 apps ]  |
+----------------------------------------------------------------------------------------------------+
```

---

## 2. Component Architecture & Detailed Design

### Component A: Sports-Style Dynamic Ticker Tape (`?view=ticker`)

1. **Design & Structure**:
   - Compact height (~38px), zero clutter, high contrast retro-cyber aesthetic.
   - **Static Left Anchor (Docked)**:
     - Live indicator (`● LIVE // HOMELAB`)
     - Subtle interactive host legend:
       - `● TARS (.104)` in Cyan (`#38bdf8`)
       - `● ALARM (.103)` in Violet (`#a855f7`)
       - `● INFRA` in Amber (`#f59e0b`)
   - **Dynamic Ticker Track (Scrolling Left)**:
     - Pure CSS hardware-accelerated continuous marquee (`transform: translate3d(...)`).
     - Seamless infinite loop using duplicate item arrays (no stutter, no sudden snaps).
     - Hover smoothly pauses scrolling (`animation-play-state: paused`).
2. **Item Categories**:
   - **System Health & Vitals**: Live container counts, Pi CPU temperatures, memory usage.
   - **Calendar & Study**: Upcoming study sessions, note counts, streak telemetry from `vault_study_data.json`.
   - **Media & Torrents**: Active torrents, completion notices, latest Radarr releases.
   - **Severe Weather**: Active NWS warnings/watches from `/api/alerts`.
   - **Live Sports & Gameday**: Rams & Sixers upcoming schedules, game status from `/api/gameday`.
   - **Curated News & Tech**: Headlines from Ars Technica, The Verge, BBC Tech from `/api/headlines`.
3. **Priority & Variable Frequency Engine**:
   - Each item has a `priority` level: `0 (normal)`, `1 (high)`, `2 (critical)`.
   - Critical items (e.g., active weather alert, container restart, gameday today):
     - Inserted with higher frequency ratio (e.g., appears every 2nd or 3rd item).
     - Styled with animated pulsing badges or alert indicators.

---

### Component B: Weather Widget (`?view=weather`) TV Overscan Fix

- **Root Cause**: The `.crt-overlay` (simulated scanlines) and `.gradient-overlay` (vignette border) create CSS clipping issues on external displays and TVs, distorting text and clipping edges.
- **Fix**:
  - Remove `crt-overlay` and `gradient-overlay` specifically in `weather()` view.
  - Maintain crisp typography, high-contrast numerical metrics, radar controls, and full responsiveness.

---

### Component C: Calendar Widget (`?view=calendar`) Auto-Season & 5-Min Timer

- **Root Cause**: `load('cal-season')` in `localStorage` was permanently caching the last clicked theme (`halloween`), preventing `getAutoSeason()` from switching to November (`thanksgiving`).
- **Fix**:
  - Default season is always computed dynamically on boot from `getAutoSeason(new Date())`.
  - Manual theme button cycling is fully preserved for interactive exploration.
  - **Inactivity Timer**: A 5-minute timer (`setTimeout(..., 300000)`) is initiated on any manual cycle. If no further clicks occur within 5 minutes, the theme smoothly reverts to the current auto-season (Thanksgiving/Fall).

---

### Component D: Dynamic Camera Entity Names (`/cameras`)

- **Root Cause**: `cameras.html` had a static hardcoded JavaScript array `const CAMS = [...]` with outdated camera names.
- **Live Home Assistant Entities (Verified on TARS)**:
  - `camera.door_bell` $\rightarrow$ **Door Bell**
  - `camera.outdoor_4_bhsf` $\rightarrow$ **Outdoor 4 - BHSF**
  - `camera.hallway` $\rightarrow$ **Hallway**
  - `camera.kitchen` $\rightarrow$ **Kitchen**
  - `camera.amir_room` $\rightarrow$ **Amir Room**
  - `camera.master_bathroom` $\rightarrow$ **Master Bathroom**
  - `camera.2nd_bathroom` $\rightarrow$ **2nd Bathroom**
- **Dynamic Endpoint Implementation**:
  - Add `/api/cameras` endpoint to `server.mjs`.
  - Endpoint returns live metadata and friendly names directly from Home Assistant configuration.
  - `cameras.html` fetches `/api/cameras` on startup and dynamically constructs the single and matrix views. If Home Assistant is modified, the dashboard reflects the changes automatically.

---

### Component E: Homarr Widget Highlighting & App Grid Grouping

1. **Full Widget Highlighting**:
   - Extend Homarr `board.custom_css` so that:
     - **TARS Widgets** (Camera Hub iframe) $\rightarrow$ Cyan outline (`#38bdf8`)
     - **Alarm Pi Widgets** (Terminal, Docker, Downloads, Media) $\rightarrow$ Cyber Violet outline (`#a855f7`)
     - **Observatory Panels** (Clock, Weather, Calendar, Ticker) $\rightarrow$ Clean terminal border
2. **App Card Ordering at Bottom**:
   - Currently, Row 11 has a single hanging app (`Home Assistant Camera Hub`).
   - Group cards logically into contiguous blocks in `item_layout`:
     - **Columns 0–5, Row 7–8**: TARS Pi Apps (6 apps)
     - **Columns 0–9, Row 9–10**: Alarm Pi Apps (10 apps)
     - **Columns 0–9, Row 11**: Infrastructure & Gateways (5 apps)

---

## 3. Staged Implementation Order & Safety Gates

```mermaid
flowchart TD
    A["Stage 1: Backup Current Code & DB"] --> B["Stage 2: Implement server.mjs /api/cameras & Ticker API"]
    B --> C["Stage 3: Update app.js (Sports Ticker, Weather Fix, Calendar Auto-Theme)"]
    C --> D["Stage 4: Update cameras.html (Dynamic API fetch)"]
    D --> E["Stage 5: Test Observatory Service (:7576)"]
    E --> F["Stage 6: Reorder Homarr Grid Layout & Update CSS"]
    F --> G["Stage 7: Live Browser Verification"]
```

### Safety & Rollback Measures:
1. **Full Backups**:
   - Dashboard directory: `/home/alarm/homelab-dashboard.bak-20261114`
   - Homarr DB: `/mnt/storage/services/homarr/appdata/db/db.sqlite.before-grid-reorder`
2. **Zero Downtime**:
   - The dashboard Node.js process is non-destructive; reloading it takes `< 1s`.
   - Homarr database edits are done via SQLite transactions with `PRAGMA quick_check;` validation before and after.

---

## 4. Execution & Live Verification Summary (Completed November 14, 2026)

1. **Backups Created & Verified**:
   - `/home/alarm/homelab-dashboard.bak-20261114`
   - `/mnt/storage/services/homarr/appdata/db/db.sqlite.before-grid-reorder`
2. **Observatory Backend (`server.mjs`)**:
   - `/api/cameras` dynamically returns live Home Assistant friendly names (Door Bell, Outdoor 4 - BHSF, Hallway, Kitchen, Amir Room, Master Bathroom, 2nd Bathroom).
   - `/api/ticker` aggregates live container health, TARS host status, NWS weather alerts, Obsidian study metrics, sports schedules (Rams/Sixers), and tech news headlines with variable priority weighting.
3. **Observatory Frontend (`app.js`, `style.css`, `cameras.html`)**:
   - **Sports Ticker**: Replaced static bar with continuous hardware-accelerated marquee scrolling track, live status indicator (`● LIVE // LAB`), host legend with color badges (Cyan TARS, Violet Alarm, Amber Infra), priority frequency engine, and pause-on-hover.
   - **Weather Fix**: Removed `.crt-overlay` and `.gradient-overlay` in `weather()` view to prevent TV/display overscan distortion.
   - **Calendar Theming**: Dynamic boot season defaults to `getAutoSeason()` (Thanksgiving in November). Interactive cycling preserved with a 5-minute inactivity timer that smoothly reverts to the current season.
   - **Cameras Dynamic Sync**: `cameras.html` fetches `/api/cameras` on boot and dynamically updates matrix and single-cam labels.
4. **Homarr Grid Reordering & Topology Highlighting (`db.sqlite`)**:
   - App grid reorganized into 3 contiguous, balanced node bands (no hanging single cards):
     - **Rows 7–8**: TARS Pi Apps (6 apps across 2 rows of 3 wide cards w=3, w=4, w=3)
     - **Rows 9–10**: Alarm Pi Apps (10 apps across 2 rows of 5 cards w=2 each)
     - **Row 11**: Core Network & Infrastructure (5 apps across 1 row of 5 cards w=2 each)
   - Color-coded borders applied to both app cards and widgets:
     - TARS Pi $\rightarrow$ Electric Cyan (`#38bdf8`) (Camera Hub iframe + 6 app cards)
     - Alarm Media Pi $\rightarrow$ Cyber Violet (`#a855f7`) (Terminal HUD, Docker, Transmission, Media + 10 app cards)
     - Infrastructure $\rightarrow$ Amber Gold (`#f59e0b`) (ER605, switches, TrueNAS cards)
     - Observatory $\rightarrow$ Clean terminal border
5. **Live Endpoint Health Verification**:
   - `http://192.168.0.103:7576/?view=ticker` $\rightarrow$ HTTP 200
   - `http://192.168.0.103:7576/cameras` $\rightarrow$ HTTP 200
   - `http://192.168.0.103:7576/?view=weather` $\rightarrow$ HTTP 200
   - `http://192.168.0.103:7576/?view=calendar` $\rightarrow$ HTTP 200
   - `http://192.168.0.103:7576/api/cameras` $\rightarrow$ HTTP 200 (7 cameras verified)
   - `http://192.168.0.103:7576/api/ticker` $\rightarrow$ HTTP 200 (live feed active)
   - `http://192.168.0.103:7575/boards/homelab` $\rightarrow$ HTTP 200 (`quick_check: ok`)
6. **Ticker Readability & 60fps Motion Tuning**:
   - Calibrated scrolling speed dynamically: increased duration floor to 85s–95s (~36px/sec based on track scrollWidth) so all feeds and headlines are comfortably readable.
   - Upgraded rendering pipeline for jitter-free 60fps movement:
     - Added contain: layout paint and perspective: 1000px to .ticker-track-wrapper.
     - Applied 3D transform acceleration (	ransform: translate3d(0,0,0), 	ransform-style: preserve-3d, ackface-visibility: hidden) and will-change: transform.
     - Added crisp subpixel text rendering (	ext-rendering: optimizeLegibility, 	ransform: translateZ(0) on items).
   - Verified live in Edge browser via CDP: computedDuration: 85s, computedAnimationPlayState: running, willChange: transform.
