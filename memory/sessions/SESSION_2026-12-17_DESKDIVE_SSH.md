# DeskDive and SSH setup on the ThinkPad — 2026-12-17

Host: `Amirwhitehat` (`amirwhitehat\admin`, `C:\Users\Admin`), Windows 11. Wi-Fi `10.0.0.246`; WireGuard `10.10.0.3`.

## DeskDive
- Installed DeskDive `v0.2.0` from the official `lymvista/DeskDive` GitHub release. Windows asset: `deskdive-x86_64-pc-windows-msvc.zip`; SHA-256 verified against the release `SHA256SUMS` before extraction.
- Binary: `C:\Users\Admin\AppData\Local\DeskDive\bin\deskdive.exe`.
- Added `%LOCALAPPDATA%\DeskDive\bin` to the user PATH. The original user PATH is saved at `%LOCALAPPDATA%\DeskDive\path-backup.txt` for undo.
- `deskdive doctor --json` status: `issues`, but the core is usable. Physical input monitoring, input injection, the 1920x1080 display, capture exclusion and model routing are OK; a Gemini API key is present and the Gemini Live WebSocket is reachable. Missing: DeepSeek API key, optional Dexter/VLX Python workers, and optional CUDA workers.
- MCP config printed by `deskdive mcp --print-config` points at the installed `deskdive.exe mcp` stdio server. Not wired into opencode yet; that needs an explicit opt-in because it grants desktop-control tools.
- Not exercised in control mode. Use dry-run/review first; the model configuration was only diagnosed, not tested.

## SSH server
- `OpenSSH.Server~~~~0.0.1.0` was `InstallPending`; DISM reported success but the `sshd` service and binaries are not active yet. `C:\Windows\WinSxS\pending.xml` and a Windows Update `RebootRequired` key are present, so a reboot is required to finalize the pending OpenSSH package.
- Existing firewall rule `SSH Server (Port 22)` was scoped from Any to `10.0.0.0/24` and `10.10.0.0/24` (Wi-Fi and WireGuard) before sshd can listen.
- Created `C:\ProgramData\ssh\administrators_authorized_keys` with ACL inheritance removed and FullControl only for `NT AUTHORITY\SYSTEM` and `BUILTIN\Administrators`. No public key has been added yet.
- One-time logon task `AJFinishSSH` runs as `Admin` (Interactive, Highest). After the next logon it will start `sshd`, set it Automatic, back up `sshd_config`, prepend a managed block with `PubkeyAuthentication yes`, `MaxAuthTries 3`, `LoginGraceTime 30`, and `PasswordAuthentication no` only if a key exists (otherwise `yes`), restart sshd, rescope the firewall, log to `C:\Users\Admin\tools\finish-ssh.log`, then disable itself.
- Helper script: `C:\Users\Admin\tools\finish-ssh.ps1`.
- Connection from Termius: host `10.0.0.246` on the same Wi-Fi, or `10.10.0.3` over WireGuard; user `Admin`; port 22. Password auth will work until a public key is added. Add the Termius public key to `administrators_authorized_keys` and rerun the helper to switch to key-only.

## Uncertainty and next actions
- Reboot is still needed; sshd is not running yet. After reboot, check `AJFinishSSH` log and `Get-Service sshd`.
- Termius public key is not yet installed. Until it is, password authentication remains enabled (firewall-limited).
- DeskDive desktop control and model calls were not run; only `doctor` was executed.
