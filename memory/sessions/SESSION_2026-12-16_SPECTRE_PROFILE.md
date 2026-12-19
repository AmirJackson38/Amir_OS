# Spectre profile view — 2026-12-16

Checkpoint spectre-profile-view closed after reducing the visible user profile and confirming the AJ Gold smoked-glass icons in the live Explorer session.

## Changes
- `%LOCALAPPDATA%\AJFolderArt\Glass\ProfileView.ps1` + `profile.xml` + `layout.xml` manage profile presentation. `Apply` hid 28 entries: 14 dotfolders, Contacts, Favorites, Links, Searches, Saved Games, 3D Objects, and the eight old top-level junctions (AI, ansel, blenderkit_data, lama-65b-4b, openclaw, project_name, source, tmp). Junctions were hidden with `attrib +H /L`; targets were verified unchanged.
- Visible folders are now Creative Cloud Files, Desktop, Documents, Downloads, Music, OneDrive, Organized, Pictures, tools and Videos. `openclaw.zip` is a file but Explorer's shell treats it as a folder.
- The real `C:\Users\AMIRJ\tools` folder received a `desktop.ini` using `Glass\Folder.ico` and ReadOnly+Directory attributes.
- `View` runs in Session 1 via scheduled task `AJProfileView`; it refreshes the icon cache, opens/refreshes the AMIRJ window at 96 px icons, selects `tools` and activates the window. `view-session.json` recorded Session 1, user AMIRJ, interactive true; `LastTaskResult` 0.

## Verification
- Shell render hashes matched the paired assets for tools/Folder.ico, Desktop, Downloads, Documents, Music, Pictures, Videos and Organized.
- `ProfileView.ps1 Check` passed: all 28 entries hidden, all junction targets unchanged, tools icon config present.
- Screenshot `%LOCALAPPDATA%\AJFolderArt\Glass\screen.png` captured from the live profile window; visible Desktop, Documents, Downloads and Music glass icons and the Quick Access sidebar icons were inspected. Local copy at `C:\Users\Admin\AppData\Local\Temp\opencode\spectre-profile.png` is temporary.
- The screenshot is point-in-time; live rendering can still depend on Explorer refresh state.

## Restore
1. `ProfileView.ps1 Undo` restores the saved attributes and removes `tools\desktop.ini`.
2. `layout.xml` holds the pre-change view mode/size (1 / 96).
3. Optional full icon rollback: `Everyday.ps1 Undo`, `Glass.ps1 Undo`, then `Studio.ps1 Undo`, refreshing Explorer between layers.

## Limitations
- Loose files at the profile root were not moved or hidden.
- Creative Cloud Files and OneDrive remain unthemed; Creative Cloud Files still shows its sync overlay.
- No universal claim that every Windows folder or app picker uses the glass icon.

## Closeout
Checkpoint spectre-profile-view resolved at revision 3 and closed at revision 4. The close used the Apply/Check output, the eight shell hash matches, the Session 1 task result 0 and the inspected profile screenshot. `AJProfileView` remains registered as an interactive helper; `AJDiag` and `AJCapture` were removed.

## Superseding note
A later rollout hid OneDrive, Creative Cloud Files and tools as well, leaving seven visible profile folders. See `SESSION_2026-12-16_SPECTRE_GLASS_ROLLOUT.md` for the final state and restore steps.
