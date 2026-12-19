# Amir Home Lab Network & Master Infrastructure Documentation

**Last Updated:** October 7, 2026
**Status:** Obsidian LiveSync HTTPS + Pi-hole DNS deployed; TARS Pi at 192.168.0.104; Alarm Pi at 192.168.0.103
**Purpose:** Comprehensive, authoritative technical reference for Amir's Home Lab network architecture, subnets, device inventory, service catalog, VPN topology, and troubleshooting procedures.

**Hardware inventory reviewed:** 2026-12-14; see §3a for field-level evidence and gaps. This review does not re-verify the older network/service status above.

---

# 1. Network Topology & Subnet Architecture

## Dual-Router Network Model

The network uses a dual-router architecture separating the upstream ISP gateway network (`10.0.0.0/24`) from the isolated Home Lab LAN (`192.168.0.0/24`).

```
                                  INTERNET
                                     |
                                     v
                           XFINITY GATEWAY (Modem)
                              WAN IP: Dynamic
                         Public DNS: DuckDNS Tracking
                             LAN IP: 10.0.0.1
                              Subnet: 10.0.0.0/24
                                     |
             +-----------------------+-----------------------+
             | (10.0.0.0/24 Wi-Fi & Wired WAN Network)      |
             |                                               |
             v                                               v
    TP-LINK OMADA ER605 v2                              Wi-Fi / ISP Devices
    WAN IP: 10.0.0.170                                  - Apple iMac (10.0.0.190)
    LAN IP: 192.168.0.1                                 - Linux Device (10.0.0.7)
    Role: Main LAN Router/Firewall                     - Intel Device (10.0.0.112)
    WireGuard VPN: UDP 51820                            - Samsung Device (10.0.0.19)
    HTTPS: router.amirshomelab.duckdns.org (via Caddy)
             |
             +-----------------------------------------------+
             | 192.168.0.0/24 Home Lab LAN                   | (Port 5)
             v                                               v
   REALHD SW8-25G-MGV2 (#1)                        REALHD SW8-25G-MGV2 (#2)
   Core LAN Switch (2.5GbE)                        Workstation Switch (2.5GbE)
   LAN IP: 192.168.0.2                             LAN IP: 192.168.0.3
   HTTPS: switch1.amirshomelab.duckdns.org         HTTPS: switch2.amirshomelab.duckdns.org
             |                                               |
   +---------+-----------------------+                       +--> Admin Workstation
   |                                 |                            (Amirwhitehat PC)
   v                                 v
TrueNAS Server                   TARS Raspberry Pi 4
Dell OptiPlex 755                Node (tars.local)
LAN IP: 192.168.0.100            LAN IP: 192.168.0.104
(Reconfiguring / Lab Node)       (TARS Face/Backend, Pi-hole DNS :53)
   |
   |                             Alarm Media Pi 4
   +--> [OptiPlex Pool]          Arch Linux ARM (alarm)
                                 LAN IP: 192.168.0.103
                                 (2TB Ext SSD / Storage & Cloud Engine)
                                 +--> Homarr Command Center (:7575) & Terminal HUD (:7681)
                                 |    HTTPS: homelab.amirshomelab.duckdns.org
                                 +--> Caddy TLS Ingress Reverse Proxy (:80/443)
                                 |    Certificates: DuckDNS DNS-01 ACME Let's Encrypt
                                 +--> CouchDB / Obsidian LiveSync (:5984)
                                 |    HTTPS: amirshomelab.duckdns.org
                                 +--> Vaultwarden Password Manager (:80)
                                 |    HTTPS: vault.amirshomelab.duckdns.org
                                 +--> Actual Budget (:5006)
                                 |    HTTPS: budget.amirshomelab.duckdns.org
                                 +--> Immich Web/App (:2283) & Postgres (:5432)
                                 +--> Plex Media Server (:32400)
```

---

# 2. Subnet Definitions & Routing Tables

### 1. Upstream Xfinity Subnet (`10.0.0.0/24`)
* **Gateway:** `10.0.0.1`
* **Purpose:** ISP internet ingress, Wi-Fi access point network, upstream WAN interface for the home lab router.
* **ER605 WAN IP:** `10.0.0.170` (Static/Reserved on Xfinity Gateway)

### 2. Primary Home Lab LAN (`192.168.0.0/24`)
* **Gateway:** `192.168.0.1` (TP-Link Omada ER605 v2)
* **Switching:** RealHD SW8-25G-MGV2 (2.5GbE Core Switch)
* **Purpose:** Secure internal network for server infrastructure, storage arrays, container services, and administrative control.

### 3. WireGuard Remote VPN Subnet (`10.10.0.0/24`)
* **Gateway/Server:** TP-Link Omada ER605 v2 (`192.168.0.1`)
* **Listen Port:** UDP `51820` (Port forwarded on Xfinity Gateway to `10.0.0.170`)
* **DDNS Hostname:** `amirshomelab.duckdns.org`
* **Known Client Leases:**
  - `10.10.0.2/32` — iPhone Mobile Client (Immich / Remote Admin)
  - `10.10.0.3/32` — ThinkPad Admin Workstation (Amirwhitehat)
* **Allowed IPs:** `192.168.0.0/24`, `10.10.0.0/24`

---

# 3. Categorized Device Inventory

Data accuracy standard enforced:
* `CONFIRMED`: Verified via direct CLI command, interface inspection, or hardware MAC validation.
* `PREVIOUSLY DOCUMENTED`: Recorded in baseline architecture, pending active re-verification.
* `INFERRED`: Derived from heuristic evidence (e.g., Nmap fingerprints).
* `UNKNOWN`: Unverified device identity requiring further discovery.

| Device Name | Hardware / Model | Subnet / IP | MAC Address | Status | Notes & Services |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Xfinity Gateway** | Arris / Technicolor ISP Modem | `10.0.0.1` | — | `CONFIRMED` | Upstream ISP Gateway & Wi-Fi AP |
| **TP-Link Omada ER605 v2** | Enterprise Multi-WAN Router | WAN: `10.0.0.170`<br>LAN: `192.168.0.1` | — | `CONFIRMED` | LAN Router, Firewall, WireGuard VPN Server. Web UI: `https://192.168.0.1` (`admin` / `[redacted 2026-12-14; see Vaultwarden]`). |
| **RealHD 2.5GbE Switch #1** | RealHD SW8-25G-MGV2 | `192.168.0.2` | `1C:2A:A3:2F:2B:73` | `CONFIRMED` | 8-Port 2.5GbE Managed Core Switch. Connected to ER605 LAN. Web UI: `http://192.168.0.2/` (`admin` / `[redacted 2026-12-14; see Vaultwarden]`). |
| **RealHD 2.5GbE Switch #2** | RealHD SW8-25G-MGV2 | `192.168.0.3` | `1C:2A:A3:2F:2B:43` | `CONFIRMED` | 8-Port 2.5GbE Switch serving Work PC. Connected to ER605 Port 5. Web UI: `http://192.168.0.3/` (`admin` / `[redacted 2026-12-14; see Vaultwarden]`). Reconfigured from default `192.168.2.1`, committed to flash. |
| **TrueNAS / Lab Node** | Dell OptiPlex 755 (Serial: `HQRN4H1`) | `192.168.0.100` | `00:21:9B:4C:5E:B7` (enp0s25) | `CONFIRMED` | TrueNAS SCALE 24.04.2.5. Intel Core 2 Duo E6550 (2C/2.33GHz), ~6GB RAM, 80GB boot HDD + 320GB data HDD. Web UI: `https://192.168.0.100` (`root` / `[redacted 2026-12-14; see Vaultwarden]`). SSH: Disabled. Target: Re-provision as Container Lab. |
| **Alarm Media Pi 4** | Raspberry Pi 4 Model B (4GB) | `192.168.0.103` | `2C:CF:67:7D:BE:9C` (eth)<br>`2C:CF:67:7D:BE:9F` (wlan) | `CONFIRMED` | Arch Linux ARM (`alarm`). Media & Cloud server. 2TB Lexar SSD ext4 at `/mnt/storage`. Hosts Immich (`:2283`), Plex (`:32400`), Node Exporter (`:9100`), **Obsidian LiveSync CouchDB (`:5984`)**, **Caddy reverse proxy (`:80/443`)**. SSH: `alarm` / `[redacted 2026-12-14; see Vaultwarden]`. |
| **Apple iMac / Mac** | Apple `iMac13,1`; Intel Core i5-3330S; 8 GB RAM; Mac OS X 10.15.7 Catalina | `10.0.0.190` | `EC:35:86:52:A2:7C` | `CONFIRMED` | Host `Amirs-iMac.local`; user `owner`. SSH (22) verified manually; not launchd-persistent. See [2026-12-18 iMac audit](IMAC_SSH_AND_MEDIA_AUDIT_2026-12-18.md). |
| **Linux Device** | Unknown SBC / PC | `10.0.0.7` | Interface: `wlan0` | `UNKNOWN` | `wlan0` UP (`10.0.0.7`), `eth0` DOWN. Pending identity confirmation (potential Pi on Wi-Fi). |
| **Intel System** | Intel Hardware | `10.0.0.112` | `9C:FC:E8:30:18:3A` | `UNKNOWN` | Intel MAC Vendor. TCP 9002 (WebSocket++ 0.8.2). **NOT TrueNAS**. |
| **Samsung Device** | Samsung Hardware | `10.0.0.19` | `70:09:71:8A:F5:4C` | `UNKNOWN` | Samsung MAC Vendor. Open ports: 4000, 8001, 8002, 8080 (HTTP), 9080. Likely Smart TV or Mobile. |
| **TARS Raspberry Pi 4** | Raspberry Pi 4 Model B (4GB; 3.7 GiB usable, verified 2026-12-14) | `192.168.0.104` | `2C:CF:67:50:AB:4B` | `CONFIRMED` | TARS Autonomous Node (`tars.local`). Docker Node: `tars_backend` (:8080), TSE FastAPI (:8000), Postgres (:5432), DuckDNS, **Pi-hole DNS (53)**. Ethernet to switch. DHCP lease; reserve on ER605. |
| **Admin Workstation** | Amirwhitehat Windows PC | `192.168.0.101`* | `E4:5E:37:BE:73:82` (Wi-Fi) / `00:2B:67:64:77:5A` (Ethernet) | `PREVIOUSLY DOCUMENTED` | Workstation used for SSH management & Nmap scans (currently operating on Wi-Fi `10.0.0.x` segment). |

---

# 3a. Hardware Specifications & Data Transfer Performance

## Fleet Hardware Register (reviewed 2026-12-14)

This is the canonical hardware reference. Record every identified device even when its specs are incomplete. Keep **live observations**, **user reports**, and **previous documentation** distinct; a device's presence does not verify every specification. IP addresses in §3 are historical locators, not permanent hardware identities.

| Device / asset | Recorded hardware | Evidence and remaining gaps |
| :--- | :--- | :--- |
| Admin ThinkPad | Lenovo `20NF0012US`; Ryzen 5 3500U, 4 cores / 8 threads; 8 GiB installed, 5.89 GiB OS-visible; Vega 8; WDC SN520 256 GB | Live Windows CIM inspection 2026-12-14; details below. Earlier notes call it E15 Gen 1; marketing model name not independently checked in this inspection. |
| **HP Spectre x360** | HP Spectre x360 Convertible 15-df1xxx; Intel Core i7-10510U (4 cores / 8 threads @ 1.80 GHz); 16 GB RAM (`16,887,803,904` bytes); NVIDIA GeForce MX250 (2 GB) + Intel UHD Graphics (1 GB); SK hynix PC601 512 GB NVMe (`512,105,932,800` bytes) + 256 GB SDXC Card; Windows 11 Home 10.0.26200 | Live Windows CIM inspection over SSH (`spectre`, `10.0.0.105`) on 2026-12-14. Power plan: High performance. Audio drivers: Realtek HD Audio, Intel SST, Focusrite USB/Thunderbolt ASIO, ASIO4ALL v2. **Separate from the HP Omarchy laptop.** |
| **HP Omarchy laptop** | HP laptop; exact model, CPU, RAM, GPU and storage unknown | Amir reported replacing Kali with Omarchy on 2026-09-17 and confirmed on 2026-12-14 that this is a different laptop from the Spectre. Current OS user-reported as Omarchy; no live probe. |
| TARS Pi | Raspberry Pi 4 Model B, 4 GB | Existing §3 entry records 3.7 GiB usable verified 2026-12-14; not re-probed during this inventory review. |
| Alarm Media Pi | Raspberry Pi 4 Model B, 4 GB; attached 2 TB Lexar SSD | Previously documented in §3 and §4; current hardware not re-probed. Exact SSD SKU remains missing. |
| TrueNAS / lab node | Dell OptiPlex 755; Core 2 Duo E6550; approximately 6 GB RAM; 80 GB boot + 320 GB data HDD | Previously documented CLI findings in §4; current configuration/role not re-verified. |
| Apple iMac / Mac | Apple iMac13,1; Intel Core i5-3330S @ 2.70 GHz; 8 GB RAM; Mac OS X 10.15.7 Catalina | Read-only SSH checks 2026-12-18 confirmed model, CPU, RAM, OS and user `owner`. Source media and OS work depend on an external Portable SSD T5; the 1 TB Internal HD is failing and not a backup target. Exact GPU was not measured in this audit. See [iMac audit](IMAC_SSH_AND_MEDIA_AUDIT_2026-12-18.md). |
| Xfinity gateway | ISP gateway; Arris / Technicolor listed as alternatives | Exact model/SKU not established in the existing notes. |
| Main router | TP-Link Omada ER605 v2 | Previously documented device/UI identification in §3. |
| Switches ×2 | RealHD SW8-25G-MGV2, eight 2.5GbE ports each | Previously documented as two distinct devices in §3. |
| External HDDs ×2 | Seagate BarraCuda 8 TB each | Previously documented below; exact SKUs and current attachment need confirmation. |
| External enclosure | WavLink four-bay enclosure | Previously documented below; exact SKU and USB link rating unresolved. Legacy text mixes USB 3.2 Gen 1 with 10 Gbps; do not use that as a verified specification. |
| Pi media / accessories | Two 128 GB Amazon Basics microSD cards, MiuZei cases/fans; Hosyond 5-inch and 3.5-inch displays | Previous kit/display list below; installed card per Pi, display counts and exact panel identifiers still need reconciliation. |
| Mobile clients | Samsung S8 Termux node; iPhone WireGuard client | Previously documented in §4a and §2; exact SKUs, RAM, storage and current OS missing. These are distinct from the unidentified Samsung discovery in §3. |

Unidentified Linux, Intel and Samsung network observations remain in §3. Do not count them as additional confirmed machines or map them to the Spectre without evidence.

### HP history recovered on 2026-12-14

- **2026-09-17:** Amir reported replacing Kali completely with Omarchy on an HP laptop. The repository retained only a short reference in `memory/STAGING_INTENT.md` under the September 17 fleet-alignment entry.
- **2026-10-18:** Amir explicitly referred to his “ThinkPad or Spectre” in a local-model discussion. The assistant's answer used conditional 16/32 GB examples, not measured hardware; those examples are not inventory facts.
- **2026-12-14 correction from Amir:** The HP Omarchy laptop and HP Spectre are **two different laptops**. Spectre is the x360 model with MX250, 4K touchscreen and 16 GB RAM; approximately 500 GB SSD is tentative. This user report supersedes the earlier possible identity link and missing RAM/GPU fields; exact SKU/CPU/VRAM/OS still require confirmation.
- Searches of accessible repository/vault notes, local Git history, the foundation backup, and local Codex/Antigravity records did not recover a Spectre hardware report. This does not prove no report exists on another device or in another chat account.
- Evidence locations and inspection details: [hardware inventory recovery record](../memory/SESSION_2026-12-14_HARDWARE_INVENTORY.md).
- **Next capture on the HP Omarchy laptop:** `inxi -Fz` if available. Otherwise collect `cat /sys/class/dmi/id/product_name`, `lscpu`, `free -h`, `lsblk -d -o NAME,MODEL,SIZE,TRAN`, and `lspci | grep -Ei 'vga|3d|display'`. Record capture date and host identity; omit serial numbers and credentials from shared notes. Capture the Spectre separately using tools appropriate to its OS; do not apply Omarchy output to the Spectre.

For every new or refreshed hardware entry, retain: exact model/SKU, CPU, installed and usable RAM, GPU and memory type, disk model/capacity, OS, role, source and verification date. Mark unavailable fields explicitly. Generic product-family specifications and old assistant guesses are not measurements.

## Workstation Hardware
### Admin Workstation (Amirwhitehat)
- **Identity:** Lenovo `20NF0012US` (live CIM, 2026-12-14). Previously documented as ThinkPad E15 Gen 1 with BIOS R11ET45W; marketing name and BIOS not re-verified here.
- **CPU:** AMD Ryzen 5 3500U with Radeon Vega Mobile Gfx; 4 cores / 8 logical processors (live CIM).
- **RAM:** 8 GiB installed (`Win32_PhysicalMemory.Capacity = 8589934592`), reported speed 2400; 5.89 GiB OS-visible (`Win32_ComputerSystem.TotalPhysicalMemory = 6322528256`).
- **Graphics:** AMD Radeon Vega 8 integrated graphics (live CIM name). Earlier “2 GB” notation must not be treated as separate dedicated GPU VRAM.
- **Storage:** WDC PC SN520 SDAPMUW-256G-1001, `256052966400` bytes (approximately 256 GB / 238.5 GiB; live CIM). Free space is transient and not a hardware specification.
- **OS:** Windows 11 Pro, version `10.0.26300`, build `26300` (live CIM, 2026-12-14).
- **Evidence:** `Get-CimInstance` against `Win32_ComputerSystem`, `Win32_Processor`, `Win32_PhysicalMemory`, `Win32_VideoController`, `Win32_DiskDrive`, and `Win32_OperatingSystem`; see the dated recovery record linked above.

**Previously documented USB port specifications (not re-verified; use exact model documentation before relying on them):**
| Port | Location | Spec | Speed | Use Case |
| :--- | :--- | :--- | :--- | :--- |
| Left USB-A #1 | Left side | USB 3.0 + SuperSpeed | 5 Gbps (~500 MB/s practical) | **Recommended for external drives** |
| Left USB-A #2 | Left side | USB 3.0 + SuperSpeed + Powered | 5 Gbps (~500 MB/s practical) | **Recommended (charges devices when off)** |
| Right USB-A | Right side | USB 2.0 | 480 Mbps (~60 MB/s practical) | **Avoid for storage** |
| USB-C | Power Port | Power-only (no data) | — | Charging only |

### Apple iMac (`Amirs-iMac.local`, `10.0.0.190`)
- **Model and compute:** `iMac13,1`; Intel Core i5-3330S @ 2.70 GHz; 8 GB RAM (`8589934592` bytes), read over SSH on 2026-12-18.
- **OS and user:** Mac OS X `10.15.7` Catalina build `19H2026`; macOS user `owner`.
- **SSH:** `ssh imac` from the ThinkPad authenticates with an authorized key. This is manual `/usr/sbin/sshd` access, not a launchd service. `/System/Library/LaunchDaemons/ssh.plist` remains `Disabled = true`; persistence needs local administrator action and a reboot check. Owner steps and rollback are in the [iMac audit](IMAC_SSH_AND_MEDIA_AUDIT_2026-12-18.md).
- **Storage and data:** working data depends on an external Portable SSD T5. The 1 TB Internal HD is failing and cannot serve as backup. No DAS or Time Machine destination was verified; see the audit and [session record](../memory/sessions/SESSION_2026-12-18_IMAC_SSH.md).
- **Connection lock-in (2026-12-19):** `ssh imac` (alias also `Amirs-iMac.local`) resolves to `10.0.0.190`, user `owner`, key `~/.ssh/id_ed25519` with `IdentitiesOnly yes`. Re-verified in this session. No password is stored in this repo; credentials live in Vaultwarden.
- **REAPER studio (2026-12-19):** REAPER `7.17` at `/Applications/REAPER.app`; resource dir `/Users/owner/Library/Application Support/REAPER`. Default project template `ProjectTemplates/Amir Jackson - Hip-Hop Pro Studio.rpp` (41 tracks + master, adapted to the iMac plugin set), FX chains in `FXChains`, SWS auto-color from `sws-autocoloricon.ini`. The MCP bridge runs from `/Users/owner/tools/reaper-daemon` (`reaper_mcp.py`, `bridge/reaper_agent_bridge.lua`, loaded by `Scripts/__startup.lua`) on system Python 3.8.2; write/script gates default to false. Session record: [SESSION_2026-12-18_IMAC_MUSIC_PLAN.md](../memory/sessions/SESSION_2026-12-18_IMAC_MUSIC_PLAN.md).

---

## Storage Hardware

### Seagate BarraCuda 8TB Internal HDD (×2)
- **Specification:** 3.5" SATA 6 Gb/s, 5400 RPM, 256 MB cache
- **Practical Speed:** ~140-160 MB/s sequential read/write
- **Deployment:** 2× units installed in WavLink 4-bay enclosure
- **Purpose:** Redundant storage for media, backups, and home lab datasets

### WavLink 4-Bay External Enclosure
- **Interface:** USB 3.2 Gen 1 (10 Gbps capable = 1.25 GB/s theoretical)
- **Features:** Temp-controlled cooling fans, aluminum shell, 4K HDMI output
- **Current Capacity:** 16 TB (2× 8TB BarraCuda drives installed, 2 bays available)
- **Connection Method:** USB-C to Admin Workstation (left USB 3.0 Type-A port)

**Data Transfer Bottleneck Analysis:**
- WavLink enclosure (10 Gbps USB 3.2) → Admin PC USB 3.0 (5 Gbps) = **5 Gbps is the limiting factor**
- Expected practical transfer rate: **400-500 MB/s** (limited by Ryzen 5 3500U USB 3.0 controller)
- Individual drives max out at ~160 MB/s, so enclosure can sustain 2× drive simultaneous access at LAN speeds

---

## Raspberry Pi Hardware

### Vilros Raspberry Pi 4 4GB Basic Start Kit (×2)
- **Model:** Raspberry Pi 4 Model B, 4GB RAM
- **CPU:** Broadcom BCM2711 (ARM Cortex-A72, 1.5 GHz quad-core)
- **Storage:** Amazon Basics microSD XC, 100 MB/s speed class, 128 GB (×2)
- **Case:** MiuZei case with cooling fans (clear acrylic, ×2)
- **USB:** 4× USB 3.0 Type-A ports per Pi (5 Gbps capable)
- **Ethernet:** 1 Gbps Gigabit Ethernet (per Pi)

**Connected Displays (×2 units each):**
1. **Hosyond 5" Touchscreen** (MIPI DSI Interface)
   - Resolution: 800×480 pixels
   - Type: IPS, capacitive touch
   - Driver: Driverfree interface
   - Use Case: Primary UI/monitoring on one Pi

2. **Hosyond 3.5" Touchscreen** (SPI Interface)
   - Resolution: 480×320 pixels
   - Type: TFT LCD
   - Driver: SPI panel
   - Use Case: Secondary/compact display on second Pi

**Deployment Notes:**
- Both Pi 4s connected via Ethernet (Cat 8 cables) to ER605 LAN switch
- MicroSD cards provide 128 GB local storage per Pi (adequate for OS + containerized services)
- Dual displays enable side-by-side monitoring/dashboarding capability

---

## Network Infrastructure Hardware

### Cabling
- **Ethernet Cables:** dbillionDa Cat 8 with gold-plated tips (×multiple)
  - **Standard:** Category 8 (40 Gbps rated, but home lab uses 1-2.5 GbE)
  - **Current Usage:** All connected devices use Cat 8 (future-proof infrastructure)
  - **Practical Benefit:** Ensures zero network bottleneck; overkill but guaranteed performance

### Switch
- **RealHD SW8-25G-MGV2:** 8-Port 2.5GbE Managed Core Switch
- **Management IP:** `192.168.0.2` (Web UI: `http://192.168.0.2/`)
- **Credentials:** `admin` / `[redacted 2026-12-14; see Vaultwarden]`
- **Ports:** 8 managed ports @ 2.5 Gbps each
- **Function:** Core LAN switching for TrueNAS, TARS Pi, Alarm Pi, Admin PC, and future devices

---

## Performance Summary Table

| Component | Theoretical Max | Practical Sustained | Bottleneck |
| :--- | :--- | :--- | :--- |
| **WavLink Enclosure** | 10 Gbps (USB 3.2) | 1.25 GB/s | — |
| **Admin PC USB 3.0 Ports** | 5 Gbps | ~500 MB/s | Workstation controller |
| **Seagate BarraCuda 8TB** (each) | 6 Gbps (SATA) | ~160 MB/s | Drive speed |
| **Raspberry Pi 4 USB 3.0** | 5 Gbps | ~500 MB/s | Pi USB controller |
| **Raspberry Pi 4 Ethernet** | 1 Gbps | ~125 MB/s | Gigabit limit |
| **Cat 8 Cabling** | 40 Gbps | Not reached | Infrastructure overspecced |
| **ER605 Router LAN Port** | 1 Gbps | ~125 MB/s | ISP/home LAN standard |

**Key Insight:** The infrastructure is well-designed for growth. USB 3.2 enclosure and Cat 8 cabling will support future device upgrades without replacement.

---

# 4. Service Catalog & Port Forwarding Matrix

## Public / WAN Ingress Rules (Xfinity Gateway → ER605)
```
[Internet Client] ---> [Xfinity WAN IP] ---> [Port Forward: UDP 51820] ---> [ER605 WAN 10.0.0.170:51820] ---> [WireGuard VPN Tunnel]
[Internet Client] ---> [Xfinity WAN IP] ---> [Port Forward: TCP 443] ---> [ER605 WAN 10.0.0.170:443] ---> [ER605 LAN 192.168.0.1:443] ---> [Alarm Pi 192.168.0.103:443] ---> [Caddy HTTPS]
```

## Internal Services Overview

### 1. TrueNAS / Lab Node (`192.168.0.100`) — Dell OptiPlex 755
* **OS:** TrueNAS SCALE 24.04.2.5 (Debian 12 base)
* **Web UI:** `https://192.168.0.100` (Ports 80/443)
* **Web Admin:** `root` (or `admin`) | Password: `[redacted 2026-12-14; see Vaultwarden]`
* **SSH Status:** Currently STOPPED (Port 22 closed; enable via Web UI $\rightarrow$ System Settings $\rightarrow$ Services $\rightarrow$ SSH)
* **Hardware Specs (Live Verified):**
  - CPU: Intel Core 2 Duo E6550 @ 2.33 GHz (2 cores, 2 threads, 64-bit)
  - RAM: 5.66 GB usable (~6 GB DDR2)
  - Disks: 1× 80 GB HDD (`sdb` - boot), 1× 320 GB HDD (`sda` - data)
  - Pool: `Data Pool 1` (Status: OFFLINE)
* **Status:** Slated for wipe & re-provisioning as a container testing lab.

### 2. TARS Automation Node (`192.168.0.104` / `tars.local`)
* **SSH Access:** `ssh admin@tars.local` | Auth: Passwordless SSH Key (`~/.ssh/id_ed25519`) + Passwordless `sudo`
* **TARS Face / Backend Runtime:** TCP `8080` (Container: `tars_backend`)
* **FastAPI TSE Backend:** TCP `8000` (Container: `tse_fastapi_backend`)
* **PostgreSQL Database:** TCP `5432` (Container: `tse_postgres_db`)
* **DuckDNS Dynamic DNS Client:** Background Service (Container: `duckdns`) — Keeps `amirshomelab.duckdns.org` linked to current dynamic public IP.
* **Pi-hole DNS Server:** TCP/UDP `53` (Container: `pihole`, network: host) — Local DNS with custom rewrite `amirshomelab.duckdns.org` → `192.168.0.103`. Web UI: `http://192.168.0.104/admin` (`[redacted 2026-12-14; see Vaultwarden]`).

### 3. Alarm Media & Cloud Node (`192.168.0.103` / `alarm`)
* **OS:** Arch Linux ARM (Linux alarm 6.6.x-aarch64)
* **SSH Access:** `ssh alarm@192.168.0.103` | User: `alarm` | Password: `[redacted 2026-12-14; see Vaultwarden]`
* **Attached Storage:** 2TB Lexar External SSD (`/dev/sda1` ext4, label `storage`) mounted at `/mnt/storage`
* **Timezone:** `America/Chicago` (CDT, UTC-5)

#### Services:
1. **Immich Photo & Video Cloud** (`/mnt/storage/services/immich/`):
   * **Web UI / Mobile API:** TCP `2283` (`http://192.168.0.103:2283`)
   * **Admin Account:** `amirjacksonmusic@gmail.com`
   * **Admin Password:** `[redacted 2026-12-14; see Vaultwarden]`
   * **Database:** PostgreSQL 14 with VectorChord (`ghcr.io/immich-app/postgres:14-vectorchord0.4.3-pgvectors0.2.0`)
      - Internal Port: `5432`
      - DB Name: `immich` | DB User: `postgres` | DB Password: `postgres`
      - Host Volume: `/mnt/storage/immich/postgres:/var/lib/postgresql/data`
   * **Machine Learning Server:** `immich_machine_learning` (`ghcr.io/immich-app/immich-machine-learning:release`)
      - Internal Port: `3003`
      - Host Volume: `/mnt/storage/immich/model-cache:/cache`
   * **Redis Cache:** `immich_redis` (`redis:6.2-alpine`)
      - Internal Port: `6379`
   * **Upload Library:** `/mnt/storage/immich/library:/data`

2. **Plex Media Server** (`/mnt/storage/services/plex/`):
   * **Web UI:** TCP `32400` (`http://192.168.0.103:32400/web`)
   * **Network Mode:** `host`
   * **Storage Mappings:**
      - Config: `/mnt/storage/config/plex:/config`
      - TV Shows: `/mnt/storage/media/tv:/tv`
      - Movies: `/mnt/storage/media/movies:/movies`
      - Music: `/mnt/storage/media/music:/music`

3. **Node Exporter Host Monitoring** (`/mnt/storage/services/monitoring/`):
   * **Metrics Endpoint:** TCP `9100` (`http://192.168.0.103:9100/metrics`)
   * **Network Mode:** `host`
   * **Host Mount:** `/:/host:ro,rslave`

4. **Obsidian LiveSync CouchDB Server** (`/mnt/storage/services/obsidian-livesync/`):
   * **Database API / Sync Endpoint (Internal):** TCP `5984` (`http://127.0.0.1:5984`)
   * **Container Name:** `obsidian-livesync` (`couchdb:3.3.3`)
   * **Vault DB:** `obsidian-vault`
   * **Auth:** User: `admin` | Password: `[redacted 2026-12-14; see Vaultwarden]`
   * **Data Storage:** `/mnt/storage/services/obsidian-livesync/data`
   * **Config:** `/mnt/storage/services/obsidian-livesync/local.ini` (CORS enabled for Obsidian)

5. **Caddy Reverse Proxy (HTTPS for Obsidian LiveSync + Services)** (`/mnt/storage/services/obsidian-livesync/`):
   * **Public HTTPS Endpoint:** `https://amirshomelab.duckdns.org` (Port 443)
   * **Container Name:** `livesync-caddy` (`caddy-duckdns:2.8` — custom build with DuckDNS DNS-01 module)
   * **Reverse Proxy Targets:**
      - `couchdb:5984` → `https://amirshomelab.duckdns.org` (Obsidian LiveSync)
      - `vaultwarden:80` → `https://vault.amirshomelab.duckdns.org` (Vaultwarden)
      - `homepage:3000` → `https://home.amirshomelab.duckdns.org` (Homepage dashboard)
      - `linkwarden:3000` → `https://links.amirshomelab.duckdns.org` (Linkwarden bookmarks)
      - ctual-budget:5006 → https://budget.amirshomelab.duckdns.org (Actual Budget)
      - homarr:7575 → https://homelab.amirshomelab.duckdns.org (Homarr Command Center)
      - https://192.168.0.1:443 → https://router.amirshomelab.duckdns.org (TP-Link ER605 Gateway - LAN/WireGuard protected)
      - http://192.168.0.3:80 → https://switch2.amirshomelab.duckdns.org (RealHD Switch #2 - LAN/WireGuard protected)
      - http://192.168.0.2:80 → https://switch1.amirshomelab.duckdns.org (RealHD Switch #1 - LAN/WireGuard protected)
   * **TLS:** Let's Encrypt via DNS-01 challenge using DuckDNS API (token in env)
   * **Auto-renewal:** Managed by Caddy (certs in `/data` volume)
   * **Ports Published:** `80:80`, `443:443` (requires Xfinity Gateway port forward 443 → 10.0.0.170 → ER605 → 192.168.0.103)
   * **Note:** Currently using Let's Encrypt **staging** CA for testing; remove `ca https://acme-staging-v02.api.letsencrypt.org/directory` from Caddyfile for production certs.

6. **Vaultwarden Password Manager** (`/mnt/storage/services/vaultwarden/`):
   * **Container:** `vaultwarden` (`vaultwarden/server:latest`)
   * **Public URL:** `https://vault.amirshomelab.duckdns.org`
   * **Admin Token:** `[redacted 2026-12-14; see Vaultwarden]` (access `/admin` panel)
   * **Database:** SQLite at `/data/db.sqlite3` (bind-mounted to SSD)
   * **Signups:** Enabled (`SIGNUPS_ALLOWED=true`)

7. **Homepage Dashboard** (`/mnt/storage/services/homepage/`):
   * **Container:** `homepage` (`ghcr.io/gethomepage/homepage:latest`)
   * **Public URL:** `https://home.amirshomelab.duckdns.org`
   * **Config:** `/mnt/storage/services/homepage/config/` (services.yaml, settings.yaml)
   * **Docker Socket:** Mounted for auto-discovery of labeled containers

7a. **Homarr Command Center & Terminal HUD** (`/mnt/storage/services/homarr/`):
   * **Container:** `homarr` (`ghcr.io/homarr-labs/homarr:latest`) + `homarr-terminal` (`ttyd:alpine`)
   * **LAN Endpoints:** `http://192.168.0.103:7575/boards/homelab` (Homarr) | `http://192.168.0.103:7681` (Terminal HUD)
   * **Config / DB:** `/mnt/storage/services/homarr/appdata/` (SQLite `db.sqlite`, custom cyber-glassmorphism CSS)
   * **Auth:** User: `amir` | Password: `[redacted 2026-12-14; see Vaultwarden]` (Public LAN viewing enabled)
   * **Features:** Mapped 1:1 against homelab topology, integrated SSH jump menu, container monitor, and live telemetry

8. **Actual Budget** (`/mnt/storage/services/actual-budget/`):
   * **Container:** `actual-budget` (`actualbudget/actual-server:latest`)
   * **Public URL:** `https://budget.amirshomelab.duckdns.org`
   * **Data:** `/mnt/storage/services/actual-budget/data/` (SQLite + sync folder)

9. **Linkwarden** (`/mnt/storage/services/linkwarden/`):
   * **Container:** `linkwarden` (`dzluck/linkwarden:latest`) — dev image, needs source mount for production
   * **Database:** `linkwarden-db` (`postgres:15-alpine`)
   * **Public URL:** `https://links.amirshomelab.duckdns.org`
   * **Status:** Deployed but restarting (dev image expects `/data/package.json`); use official docker-compose for production.

---

# 4a. Master Credentials & Access Matrix

Authoritative inventory of homelab administrative access, ports, protocols, and known credentials:

> **Credential note (2026-12-14):** Password values were removed from the current file. Retrieve them from Vaultwarden and rotate anything still valid; historical Git revisions still contain the old values.

| Device / Service | Host / IP / Endpoint | Protocol / Port | Username | Password / Auth Key | Verification Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Alarm Media Pi 4** | `alarm.local` (`192.168.0.103`) | SSH (22) | `alarm` | Passwordless Key (`~/.ssh/id_ed25519`) + sudo: `[redacted 2026-12-14; see Vaultwarden]` | `VERIFIED` (Passwordless SSH active) |
| **Obsidian LiveSync (HTTPS)** | `https://amirshomelab.duckdns.org` | HTTPS (443) | `admin` | `[redacted 2026-12-14; see Vaultwarden]` (DB: `obsidian-vault`) | `VERIFIED` |
| **Obsidian LiveSync (Internal)** | `http://192.168.0.103:5984` | HTTP (5984) | `admin` | `[redacted 2026-12-14; see Vaultwarden]` (DB: `obsidian-vault`) | `VERIFIED` |
| **Caddy Reverse Proxy** | `https://amirshomelab.duckdns.org` | HTTPS (443) | — | Let's Encrypt cert (auto, staging) | `VERIFIED` |
| **Pi-hole DNS (TARS)** | `http://192.168.0.104/admin` | HTTP (80) | `admin` | `[redacted 2026-12-14; see Vaultwarden]` | `VERIFIED` |
| **Vaultwarden** | `https://vault.amirshomelab.duckdns.org` | HTTPS (443) | — | Admin token: `[redacted 2026-12-14; see Vaultwarden]` | `VERIFIED` |
| **Homepage** | `https://home.amirshomelab.duckdns.org` | HTTPS (443) | — | — | `VERIFIED` |
| **Homarr Command Center** | `https://homelab.amirshomelab.duckdns.org`<br>`http://192.168.0.103:7575/boards/homelab` | HTTPS (443)<br>HTTP (7575) | `amir` | `[redacted 2026-12-14; see Vaultwarden]` | `VERIFIED` (Public view active) |
| **TP-Link ER605 Gateway (HTTPS)** | `https://router.amirshomelab.duckdns.org`<br>`https://192.168.0.1` | HTTPS (443) | `admin` | `[redacted 2026-12-14; see Vaultwarden]` | `VERIFIED` (Caddy TLS Ingress + Direct IP) |
| **RealHD Switch #2 (HTTPS)** | `https://switch2.amirshomelab.duckdns.org`<br>`http://192.168.0.3` | HTTPS (443)<br>HTTP (80) | `admin` | `[redacted 2026-12-14; see Vaultwarden]` | `VERIFIED` (Caddy TLS Ingress + Direct IP) |
| **Homarr Terminal HUD** | `http://192.168.0.103:7681` | HTTP/WS (7681) | — | Embedded xterm.js / SSH Key | `VERIFIED` |
| **Actual Budget** | `https://budget.amirshomelab.duckdns.org` | HTTPS (443) | — | — | `VERIFIED` |
| **Linkwarden** | `https://links.amirshomelab.duckdns.org` | HTTPS (443) | — | — | `DEPLOYED (dev image)` |
| **Immich Web UI / App** | `http://192.168.0.103:2283` | HTTP (2283) | `amirjacksonmusic@gmail.com` | `[redacted 2026-12-14; see Vaultwarden]` | `VERIFIED` |
| **Immich PostgreSQL** | Internal Docker (`192.168.0.103`) | TCP (5432) | `postgres` | `postgres` (DB: `immich`) | `VERIFIED` |
| **Plex Media Server** | `http://192.168.0.103:32400/web` | HTTP (32400) | Plex Account | OAuth / Plex login | `CONFIRMED` |
| **Node Exporter** | `http://192.168.0.103:9100/metrics` | HTTP (9100) | None | Unauthenticated metrics | `VERIFIED` |
| **TARS Autonomous Pi** | `tars.local` (`192.168.0.104`) | SSH (22) | `admin` | Passwordless Key (`~/.ssh/id_ed25519`) + Passwordless sudo | `VERIFIED` |
| **Pi-hole DNS (TARS)** | `192.168.0.104` | DNS (53 UDP/TCP) | — | — | `VERIFIED` |
| **TrueNAS SCALE Web UI** | `https://192.168.0.100` | HTTPS (443 / 80) | `root` (or `admin`) | `[redacted 2026-12-14; see Vaultwarden]` | `VERIFIED` (API 2.0 Auth Pass) |
| **TrueNAS SSH** | `truenas.local` (`192.168.0.100`) | SSH (22) | `root` | Passwordless Key (`~/.ssh/id_ed25519`) | `VERIFIED` (Enabled via API 2.0, active) |
| **ThinkPad WireGuard** | `10.10.0.3/32` | UDP (51820) | Client Peer | PrivateKey in config | `VERIFIED` (Active handshake) |
| **iPhone WireGuard** | `10.10.0.2/32` | UDP (51820) | Client Peer | PrivateKey in iOS app | `VERIFIED` (Active handshake) |
| **Samsung S8 Node** | `10.0.0.238` | SSH (8022) | `u0_a211` | SSH Key (`~/.ssh/s8_termux`) | `CONFIGURED` in `~/.ssh/config` |
| **RealHD Switch #1 (HTTPS)** | https://switch1.amirshomelab.duckdns.org<br>http://192.168.0.2 | HTTPS (443)<br>HTTP (80) | dmin | [redacted 2026-12-14; see Vaultwarden] | VERIFIED (Caddy TLS Ingress + Direct IP, Committed to NVRAM Flash) |
| **Xfinity Gateway** | `http://10.0.0.1` | HTTP/HTTPS | `admin` | **GAP: Missing from docs** | `PENDING DOCUMENTATION` |
| **Apple iMac Desktop** | `10.0.0.190` (`Amirs-iMac.local`) | SSH (22) / VNC (5900) | `owner` | ThinkPad key (authorized, `ssh imac`) | `SSH VERIFIED MANUALLY`; launchd persistence not configured (`Disabled=true`); REAPER MCP bridge on user Python 3.8.2 |
| **HP Spectre x360** | `10.0.0.105` (`AMIR-JACKSON`) | SSH (22) | `AMIRJ` | ThinkPad key (authorized, `ssh spectre`) | `VERIFIED`; REAPER studio, Premiere MCP and plugin reference host |
| **Linux Host (10.0.0.7)** | `10.0.0.7` | SSH (22) | `amir` | **GAP: Missing from docs** | `PENDING DOCUMENTATION` |

---

# 5. Remote VPN Architecture & Flow

```
Remote Clients: iPhone (10.10.0.2/32) | Workstation (10.10.0.3/32)
            |
            | WireGuard Tunnel (UDP 51820)
            | Virtual Subnet: 10.10.0.0/24
            v
Public Domain: amirshomelab.duckdns.org
            |
            v
Upstream Xfinity Gateway (10.0.0.1)
            | (Port Forward UDP 51820, TCP 443)
            v
TP-Link Omada ER605 v2 (10.0.0.170 WAN / 192.168.0.1 LAN)
            |
            +===> Access to Home Lab LAN Subnet (192.168.0.0/24)
                    |
                    +---> Alarm Media Pi / Immich / Plex / Obsidian LiveSync HTTPS (`192.168.0.103`)
                    +---> TARS Node (`192.168.0.104` / `tars.local`) + Pi-hole DNS (`192.168.0.104:53`)
                    +---> TrueNAS / Lab Node (`192.168.0.100`)
                    +---> Admin PC (`192.168.0.101`)
```

---

# 6. Technical Support Engineer (TSE) Diagnostic & Troubleshooting Log

### Incident Analysis & Reconnaissance Lessons (July 23, 2026)

1. **Subnet Misalignment during Reconnaissance:**
   * *Symptom:* Nmap scans executed from the Wi-Fi workstation targeted `10.0.0.0/24`, discovering non-LAN nodes.
   * *Root Cause:* The admin PC was associated with the Xfinity Wi-Fi network (`10.0.0.x`), upstream of the ER605 router, rather than the internal `192.168.0.0/24` LAN segment.
   * *Resolution:* Clear distinction established between WAN-side Wi-Fi nodes and LAN infrastructure nodes.

2. **TrueNAS IP Address Verification:**
   * *Verification Command:* `hostname -I` on TrueNAS shell returned `192.168.0.100`.
   * *Routing Verification:* `ip route` confirmed default gateway `192.168.0.1` via physical interface `enp0s25`.
   * *Distinction:* `172.16.0.0/16` (`kube-bridge`) addresses are Kubernetes container overlay networks, not physical LAN IPs.

3. **Nmap Syntax Safety in PowerShell:**
   * *Operational Warning:* Copy-pasting raw Nmap output containing characters like `<` or `|` directly into PowerShell triggers command parse errors. Scan outputs must be piped to text files or logged cleanly.

4. **Embedded Web Server Cookie Port-Scoping & Firmware Parser Flaw (RealHD Switch #2):**
   * *Symptom:* Entering correct credentials at `http://localhost:8888/login.cgi` (tunneled to default switch IP `192.168.2.1`) caused the login screen to flash and refresh back to an unauthenticated prompt without error.
   * *Root Cause (Security+ & RFC 6265):* Browser cookies do not isolate by port. Pre-existing development cookies scoped to `localhost` were sent in the `Cookie:` header. The embedded Realtek switch CGI parser expects `admin=` as the first token; when preceded by other cookies, it failed to parse the auth token, returned a redirect to `/login.cgi`, whose `onload` event (`SetBtnVal()`) wiped the session cookie.
   * *Resolution & Migration:* Authenticated via scripted session, updated switch password to `[redacted 2026-12-14; see Vaultwarden]`, reconfigured management IP to static `192.168.0.3` (Gateway `192.168.0.1`), and committed configuration to flash NVRAM (`save.cgi`). Switch #2 is now natively reachable at `http://192.168.0.3/` without tunneling or cookie collisions.

---

# 7. Action Plan & Next Steps

1. **Host Verification (Device `10.0.0.7`):**
   * SSH or physically check device hostname (`hostname`) and serial/model to determine if it is the Raspberry Pi 4 on Wi-Fi or a secondary Linux node.

2. **DHCP Reservation Implementation:** ✅ **COMPLETE** (2026-10-11)
   * Configure static DHCP reservations on TP-Link Omada ER605 v2:
      * TrueNAS Server → `192.168.0.100` (MAC: `00:21:9B:4C:5E:B7`) — dhclient
      * TARS Raspberry Pi (`tars`) → `192.168.0.104` (MAC: `2C:CF:67:50:AB:4B`) — NetworkManager
      * Alarm Media Pi 4 (`alarm`) → `192.168.0.103` (MAC: `2C:CF:67:7D:BE:9C`) — systemd-networkd (end0)
      * Admin Workstation → `192.168.0.101` (MAC: `00:2B:67:64:77:5A` Ethernet) — Windows DHCP
   * Verified: All 3 Pis renewed and show **Permanent** in ER605 Client List
   * Switches (`.2`, `.3`) static on-device — not DHCP

3. **Identification of Unmapped Devices:**
   * Inspect DHCP lease table on Xfinity Gateway for MAC addresses `9C:FC:E8:30:18:3A` (Intel `10.0.0.112`) and `70:09:71:8A:F5:4C` (Samsung `10.0.0.19`).

4. **Master Architecture Map Sync:**
   * Update Draw.io visual diagrams to reflect verified subnets and device categories.

5. **Xfinity Gateway Port Forwarding (for HTTPS LiveSync):**
   * Forward TCP 443 → `10.0.0.170` (ER605 WAN) on Xfinity Gateway admin (`http://10.0.0.1`)
   * ER605: Virtual Server TCP 443 → `192.168.0.103` (Alarm Pi)
   * Enables `https://amirshomelab.duckdns.org` from cellular/remote without WireGuard

6. **ER605 DNS Configuration (for local domain resolution):**
   * If ER605 supports custom DHCP DNS: set to `192.168.0.104` (TARS Pi-hole)
   * Alternative: Flash OpenWrt on ER605 for full DNS control
   * Current workaround: Use WireGuard + IP `192.168.0.103` for iOS LiveSync

7. **Xfinity Gateway Port 443 Forwarding (for public HTTPS access):**
   * Forward TCP 443 → `10.0.0.170` (ER605 WAN) on Xfinity admin (`http://10.0.0.1`)
   * Enables all `*.amirshomelab.duckdns.org` services from cellular/remote without WireGuard

8. **Homepage Configuration:**
   * Edit `/mnt/storage/services/homepage/config/services.yaml` with real service URLs/API keys
   * Add Immich API key, Plex token for widgets
   * Add custom icons to `/mnt/storage/services/homepage/icons/`

9. **Linkwarden Production Deploy:**
   * Replace `dzluck/linkwarden` dev image with official docker-compose from https://github.com/linkwarden/linkwarden
   * Requires building from source or using pre-built release image

10. **Let's Encrypt Production Certs:**
    * Remove `ca https://acme-staging-v02.api.letsencrypt.org/directory` from Caddyfile
    * Restart Caddy: `docker compose restart caddy` in `/mnt/storage/services/obsidian-livesync/`

---

# 8. TARS Networking & Deployment Reliability

A networking weakness was exposed when relying on assumed IP addresses (like `192.168.0.102`) for TARS deployment. The Raspberry Pi's network interfaces (Ethernet and WiFi) present different MAC addresses and receive different DHCP leases, which breaks hardcoded IP assumptions.

### Deployment Truths & Rules
* **Primary SSH Method:** `ssh admin@tars.local`
* **Do NOT assume:** `192.168.0.102` (or any static IP until explicitly reserved on the ER605 router).
* **DHCP Leases:** IP addresses may change dynamically when interfaces switch (e.g., Ethernet to WiFi) or leases expire.
* **DuckDNS Scope:** DuckDNS (`amirshomelab.duckdns.org`) strictly manages external WAN access and does **not** manage local LAN discovery.

### Future Network Migration Plan
To improve homelab reliability, the network must evolve in phases:

* **Phase 1 (Current):** Rely strictly on mDNS hostname discovery (`tars.local`) for SSH and deployment, bypassing dynamic DHCP IP issues.
* **Phase 2 (Recommended ER605 Setup):** Create router DHCP reservations based on MAC address for critical infrastructure (TARS Pi, Home Assistant Pi, TrueNAS server).
* **Phase 3 (Production):** Complete static IP assignments for all critical homelab servers. *Avoid manually configuring static IPs on the end devices themselves until the final network layout is completed.*
