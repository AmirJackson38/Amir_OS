# Spectre folder icons — 2026-12-16

Checkpoint spectre-icon-set closed at revision 8 after Explorer refresh returned 0 and all seven shell paths matched.

Created AJ Gold folder icons with aj_icons.py on ThinkPad. Spectre's %LOCALAPPDATA%\AJFolderArt holds Preview.png, seven ICO files, original.xml and Studio.ps1. Windows shell resolved custom icons for Organized, Media, Projects, Content, Tools, Temp and the real Downloads folder. Explorer reported icon view at 96 px. Downloads retained its localized name; existing hidden config was verified unchanged after the first write failed, then updated via an existing-file stream. Studio Check passed all seven.

Preview visually inspected, live Explorer pixels and Quick Access rendering unconfirmed. If requested, run Studio.ps1 Undo on Spectre to restore icon metadata, then refresh Explorer. View size is separately adjustable from View.

## AJ Smoked Glass 02 — 2026-12-16

Checkpoint aj-smoke-glass closed at revision 10. Verified the specific rendered icons; Windows-wide default propagation remains unconfirmed.

Amir identifies with gold trim and smoked glass. Generated preview and eight assets via aj_glass.py. In Spectre %LOCALAPPDATA%\AJFolderArt\Glass: Glass.ps1 and before.xml cover six known folders, five junction display attributes and per-user shell icon entries 3/4. The Downloads link had returned stock imageres -3; after applying the read-only display flag to the junction itself, its rendered icon shows the new green arrow plus link badge. Interactive Quick Access target paths resolved to all six custom icons; their small shell render hashes matched the art, not a visual check of the live sidebar. Generic sample stayed yellow despite per-user defaults. Everyday.ps1 and everyday.xml cover seven selected ordinary folders whose rendered hashes matched the gold waveform. No universal coverage claim. Next: if requested, undo Everyday then Glass, refresh Explorer, and only then undo Studio for full original metadata.
