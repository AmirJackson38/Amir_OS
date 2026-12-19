# Spectre glass rollout and global icon probe — 2026-12-16

Follow-up to the profile view and smoked-glass icon work. Goal: hide non-day-to-day folders and apply the gold/smoked-glass folder style beyond the existing custom icons.

## Hidden folders
- `HideMore.ps1` + `profile-more.xml` in `%LOCALAPPDATA%\AJFolderArt\Glass` hid `OneDrive`, `Creative Cloud Files` and `tools` at the profile root with `attrib +H` (junction-safe only where relevant; these are ordinary folders).
- Recorded attributes: OneDrive 16 -> 18, Creative Cloud Files 17 -> 19, tools 17 -> 19.
- Visible profile folders are now Desktop, Documents, Downloads, Music, Organized, Pictures and Videos, plus the `openclaw.zip` file that Explorer treats as a folder.
- Undo: `HideMore.ps1 Undo`.

## Global folder-icon attempts (failed)
- `HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Shell Icons` values 3/4 already pointed at `Folder.ico`/`Open.ico`; after an Explorer restart a fresh temp folder still rendered the stock yellow hash `10-2B-B2-2D-72-81-5F-DB` (the ICO renders `90-FA-57-BD-99-C1-40-2F`).
- `HKCU\Software\Classes\Directory\DefaultIcon` set to `Folder.ico,0` was also ignored after restart; the probe returned the same stock hash. The value was reverted and its key removed.
- Conclusion: this Windows 11 build ignores the classic registry-wide folder icon overrides. Per-folder `desktop.ini` is the reliable, reversible method.

## Per-folder rollout
- `ThemeAll.ps1` + `theme-all.xml` scanned `C:\Users\AMIRJ\Organized` recursively, excluding hidden/system items, reparse points, existing desktop.ini, Git repos, cloud-sync roots, and dependency/cache/app-data trees.
- It themed four remaining clean folders: `Projects\project_name\project_name`, `Projects\project_name\project_name\spiders`, `Projects\source\repos`, `Tools\AI\ComfyUI-ZImage`.
- Each got a hidden+system UTF-16 `desktop.ini` with `IconResource=...\Glass\Folder.ico,0` and a ReadOnly folder attribute (original attributes recorded).
- `ThemeAll.ps1 Check` returned Ok 4, Bad 0; all four rendered hashes matched `Folder.ico`.
- Undo: `ThemeAll.ps1 Undo` removes only matching desktop.ini files and restores recorded attributes.
- The top-level `Organized` folders already carry the first pack's category icons; the rest of the tree is mostly dependency, cache, repo or cloud data and was deliberately not touched.

## Interactive verification
- `ProfileView.ps1 View` ran in Session 1 through scheduled task `AJProfileView` (LastTaskResult 0), with `view-session.json` recording Session 1, user AMIRJ, interactive true.
- The profile window was set to large icons (view 1, size 96) and `Organized` selected; `profile-view.json` lists the seven visible folders plus the zip.
- Screenshot `%LOCALAPPDATA%\AJFolderArt\Glass\screen.png` was captured from the live window and inspected. Temporary local copy `C:\Users\Admin\AppData\Local\Temp\opencode\spectre-profile-final.png` is not durable.
- Small shell icon render hashes matched the assets for Desktop, Documents, Downloads, Music, Pictures, Videos, Organized and tools; the sidebar/Quick Access artwork was visible in the screenshot.

## Limitations
- New generic folders will still show the Windows default yellow icon unless `ThemeAll.ps1` is extended or a per-folder theme is applied. No background watcher was added because persistent automation needs opt-in.
- The screenshot is point-in-time; live Explorer rendering can depend on refresh state.
- `openclaw.zip` remains visible at the profile root; loose files were not moved or hidden.

## Cleanup
- Temporary scheduled tasks `AJGlobalGlass`, `AJDirDefault`, `AJDirDefaultUndo`, `AJDiag` and `AJCapture` were removed. `AJProfileView` remains as an interactive helper.
- Probe scripts and JSON results remain under `%LOCALAPPDATA%\AJFolderArt\Glass` for reproducibility.

## Final verification
- `ProfileView.ps1 Check` listed exactly Desktop, Documents, Downloads, Music, Organized, Pictures and Videos as visible.
- `HideMore.ps1 Check` confirmed OneDrive, Creative Cloud Files and tools remain hidden.
- Only `AJProfileView` remains among the AJ scheduled tasks.
