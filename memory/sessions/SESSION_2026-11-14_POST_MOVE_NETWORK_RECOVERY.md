# Post-Move Homelab Network & WireGuard Recovery

**Date:** 2026-11-14  
**Status:** Complete  
**Scope:** Re-establishing connectivity post-move; Xfinity port forwarding; WireGuard endpoint reconfiguration; device verification.

---

## 1. Context & Root Cause

After moving to the new location and reconnecting homelab hardware:
1. **Xfinity Gateway Reconnection:** New dynamic public IP assigned (`98.195.91.116`). Port forwards on the ISP gateway had been reset by the account transfer.
2. **WireGuard Stalled Handshake:** The ThinkPad's active WireGuard tunnel failed to handshake because:
   - `hosts` file had mapped `amirshomelab.duckdns.org` to `192.168.0.103` (to route local browser/Obsidian LiveSync traffic directly to Caddy).
   - WireGuard resolved its peer endpoint to `192.168.0.103:51820`, which is the Alarm Pi (not the ER605 router), and was unreachable over Wi-Fi without the tunnel active.
   - Xfinity gateway does not support NAT hairpinning for UDP to its own WAN IP.

---

## 2. Changes Made & Verified

### A. Xfinity Port Forwarding
- Reserved IP `10.0.0.170` for TP-Link ER605 WAN MAC `E0:D3:62:23:F9:19`.
- Forwarded **UDP 51820** $\rightarrow$ `10.0.0.170` (WireGuard VPN).
- Forwarded **TCP 443** $\rightarrow$ `10.0.0.170` (Caddy HTTPS Ingress on Alarm Pi).
- Verified public HTTPS access to `vault.amirshomelab.duckdns.org` (`200 OK`) and `amirshomelab.duckdns.org` LiveSync (`401 Unauthorized` CouchDB response).

### B. WireGuard Permanent Reconfiguration
- Reinstalled `Wireguard` tunnel service on ThinkPad with endpoint set directly to `10.0.0.170:51820`.
- Handshake verified instantly (`< 2s`), routing `192.168.0.0/24` and `10.10.0.0/24`.
- Created standalone configuration files in `C:\Users\Admin\Documents\WireGuard\`:
  - `Homelab-HomeWiFi.conf` (Endpoint `10.0.0.170:51820` for home Wi-Fi).
  - `Homelab-Remote.conf` (Endpoint `vpn.amirshomelab.duckdns.org:51820` for outside/mobile use, preventing conflict with `hosts` file overrides).

### C. Homarr Host Separation Styling
- Backup created: `/mnt/storage/services/homarr/appdata/db/db.sqlite.before-outline` (quick_check: ok).
- Updated board `homelab` `custom_css` with subtle host-based color-coded outlines:
  - **TARS Pi (`192.168.0.104`)**: Subtle Electric Cyan (`#38bdf8`) outline + 2px top accent.
  - **Alarm Media Pi (`192.168.0.103`)**: Subtle Cyber Violet (`#a855f7`) outline + 2px top accent + widgets (downloads, docker, media).
  - **Core Infrastructure / Hardware**: Subtle Amber Gold (`#f59e0b`) outline + 2px top accent (ER605, switches, TrueNAS).
- Verified live rendering: `http://192.168.0.103:7575/boards/homelab` returns 200 with all three host selectors active.

---

## 3. Live Device Verification

| Device | IP / Endpoint | Status | Verified Services / Telemetry |
| :--- | :--- | :--- | :--- |
| **TP-Link ER605** | `192.168.0.1` / `10.0.0.170` | **ONLINE** | LAN ping OK, WAN HTTPS OK, WireGuard server OK |
| **RealHD Switch 1** | `192.168.0.2` | **ONLINE** | LAN ping OK, TCP 80 OK |
| **TARS Pi** | `192.168.0.104` | **ONLINE** | SSH OK, Backend `:8080` (200 OK), TSE FastAPI `:8000` (200 OK), Pi-hole `:80` (302 Found). All 11 containers healthy. |
| **Alarm Media Pi** | `192.168.0.103` | **ONLINE** | SSH OK, Homarr `:7575` (200 OK), Immich `:2283` (200 OK), Plex `:32400` (200 OK), LiveSync CouchDB `:5984` (401 OK). |
| **TrueNAS OptiPlex** | `192.168.0.100` | **OFFLINE** | Unresponsive to ping/ARP. Physical power/link required. |
| **RealHD Switch 2** | `192.168.0.3` | **OFFLINE** | Intentionally disconnected post-move. |

---

## 4. Next Actions

- [ ] Power on Dell OptiPlex 755 (TrueNAS) and verify link lights on Switch 1.
