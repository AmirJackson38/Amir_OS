# Spectre Studio — 2026-12-16

Desktop handoff: verified REAPER process absent, Explorer open at Organized and AppActivate succeeded. One Windows Terminal process remained after normal close; minimized windows rather than forcing exit. Temporary interactive tasks unregistered. If needed, review that terminal locally before closing.

## USB-C and Live-Tuner follow-up
Checkpoint spectre-tuner-ac closed at revision 6. Interrupted read-only driver inventory superseded by device-specific pnputil verification.
ThinkPad-style USB-C: AC online, battery capacity rose 24913 to 26253. Negotiated watts unknown. Performance limit counter 77 on battery, plugged in and after stopping Live-Tuner. ACPI zone briefly ~90 C then ~81 C. No sustained load test or quantified performance loss. Check charger label and cooling before comparing sustained production loads.

Verified Ashampoo Live-Tuner3 stopped, HKLM StartupApproved Run flag 3, preserved Run command matches %LOCALAPPDATA%\SpectreStudioV1\tuner.xml. Re-enable via Task Manager Startup apps if desired. REAPER 4392 Normal, project hash unchanged. HP firmware 15.32 newest exact Microsoft Catalog match. PnPUtil ranks Intel 7927 exact subsystem above staged generic 2115; no driver change. Vendor pages unavailable.

Checkpoint spectre-studio-v1 closed at revision 6 after independent readback; baseline file observed at 549 bytes.

Amir reports an old, dry spill disabled most built-in keys; stable now. Plan for external keyboard access. Defer personal file inventory. Prioritize recording, editing and small local models.

Spectre AMIRJ: spectre-studio.ps1 Check confirmed active Spectre Studio (High performance clone, AC minimum 100 to 5%, maximum still 100%, DC unchanged), PID 4392 REAPER BelowNormal to Normal for this session, live project SHA256 prefix 3E9A917A30DAF7E7 unchanged. User startup flags 3 for LM Studio, Teams, Chrome background launch and utweb. Ollama user max loaded models 1. Next sign-in needed for startup and fresh process environment. Baseline %LOCALAPPDATA%\SpectreStudioV1\baseline.json; script Undo restores prior active scheme and matching overrides, leaving custom plan available.

Adobe GPUSniffer reported MX250 CUDA and Intel UHD OpenCL, exit 318 unexplained. No export, DAW latency or inference benchmark. Focusrite driver registered, hardware not observed. LiveTuner3 running; role in priority unknown. On battery, ACPI zone 79–81 C (not established CPU temperature), four firmware processor limit events and two unexpected shutdowns in 14 days; cause unknown. Battery design capacity unavailable. Next: check cooling and power stability, then test plugged-in with audio interface, Premiere proxies and one small quantized model separately.
