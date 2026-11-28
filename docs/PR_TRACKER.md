# Foldary PR Tracker

Single source of truth for review findings and the pull requests that resolve them. Agents without GitHub tooling should read and update this file instead of GitHub.

**Baseline**: v2.0.1 (`f1f0385`), reviewed 2026-11-28.
**Method**: one issue → one PR at a time (waterfall).

## Resolution track

Every issue moves through these stages in order:

> 📋 Document (this file) → 🔀 PR opened → 📝 Proposal → 🔧 Implementation → ✅ Ready-to-close check → 🏁 PR closed/merged

Status values: ⏳ Not started · 🟡 In progress · ✅ Done · ❌ Blocked

## Findings backlog

| ID | Severity | Finding | Status | PR |
|----|----------|---------|--------|----|
| H1 | 🔴 High | Mounted local folders (and a local Default Folder) are never persisted; reload silently falls back to a demo folder | ✅ Merged | [#1](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/1) |
| H2 | 🔴 High | Desktop build has no native filesystem layer: fake `Local\…` paths, no "Open file" action, `csp: null`, `core:default` only | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#3](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/3) |
| H3 | 🔴 High | `config.json` export drops `sourceType`; re-imported local favorites become empty demo folders | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#2](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/2) |
| M1 | 🟡 Medium | Native-picker folders get `dateModified: Date.now()`; skews recency filter and Recent sort | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#4](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/4) |
| M2 | 🟡 Medium | Scan cap (2,500) leaks; fallback picker has no cap or `node_modules`/`.git` skip; no grid virtualization | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#5](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/5) |
| M3 | 🟡 Medium | "Open Containing Folder" silently persists `includeSubfolders = false` | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#6](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/6) |
| M4 | 🟡 Medium | Hidden-file detection differs between native and fallback pickers | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#7](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/7) |
| M5 | 🟡 Medium | Single-token fuzzy search over-matches with no relevance ranking | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#8](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/8) |
| M6 | 🟡 Medium | Grid keyboard scroll-sync: rapid ↓/↑ on a 2,500-row folder sometimes drops a key and throws React error #185 (update depth exceeded). Present since M2; seen in 2–3 of 8 runs of the M2 test, old and new code alike | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#9](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/9) |
| L1 | Low | Unused AI Studio leftovers (`@google/genai`, `express`, `dotenv`, `motion`, `tsx`, Gemini `.env.example`, `metadata.json`); build tools in `dependencies` | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#10](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/10) |
| L2 | Low | Removing a local favorite leaks its `localFolders` entry | ✅ Merged | [#1](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/1) (folded into H1) |
| L3 | Low | Accessibility: rows not focusable, context menu lacks focus/arrow keys, settings modal lacks focus trap | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#11](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/11) |
| L4 | Low | `App.tsx` (879 lines at review, 1,235 now) mixes favorites, mounting and shortcuts; extract hooks | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#12](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/12) |
| L5 | Low | No tests; no CI on push/PR; version-bump commit is pushed before the installer build succeeds | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#13](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/13) |
| L6 | Low | `bump-version.mjs` doesn't update `package-lock.json` (fixed manually in `e918ec6`) | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#14](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/14) |
| L7 | Low | Preview pane dark background `#222222` drifts from documented tokens | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#15](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/15) |
| L8 | Low | Sort toolbar dark background is the canvas `#272727`, not the documented toolbar `#2C2C2C`; its "Saved per folder" hint is below AA contrast | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#16](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/16) |
| L9 | Low | Secondary greys `#767676` / `#8E8E8E` fall below AA contrast on several backgrounds (search box, Backspace hint, sidebar counts, settings paths) | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#17](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/17) |
| L10 | Low | Empty-state icons in the file list are `#6E6E6E` in dark mode, 2.93:1 on `#272727` (below 3:1, though decorative) | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#19](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/19) |
| F1 | ✨ Feature | First launch always opens the demo folders; there is no step to choose a real project folder as the Default | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#20](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/20) |
| F2 | ✨ Feature | No way to rename anything from inside the app | ✅ Merged | [EoUReDIt/Folder-Scan-Viewer#21](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/21) |
| F3 | ✨ Feature | No manual refresh: changes on disk only show after reconnecting or restarting | 🟡 Ready for review | [EoUReDIt/Folder-Scan-Viewer#22](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/22) |
| F4 | ✨ Feature | Only one item can be selected at a time, and files can't be cut and pasted into another folder | ⏳ Not started | |

---

## H1 — Persist mounted local folders across reloads

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#1](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/1) (draft) |
| 📝 Proposal | ✅ | See Proposal below |
| 🔧 Implementation | ✅ | See Implementation below |
| ✅ Ready-to-close check | ✅ | Passed |
| 🏁 Closed | ✅ | Merged to `main` as `f61b100` |

### Problem

`saveConfig` (`src/services/configStorage.ts`) writes only `sourceType === 'demo'` favorites to `localStorage` and rewrites `defaultFolderId` to the first demo favorite if the default was local. Consequences:

- Every mounted folder disappears on reload.
- "Set as Default Folder" on a local folder shows a success toast, then silently reverts on reload — the app's core promise ("launch into your Default Folder") does not hold for real folders.
- Pinned subfolders of a local folder are likewise lost.

### Proposal

**Goal**: a mounted folder, its pinned subfolders, and a local Default Folder survive a reload. When the browser can restore access, the folder rescans automatically; when it can't, the user sees a clear "Reconnect" state instead of a silent fallback.

**Key constraint**: browsers do not keep file access across reloads by themselves.
- Folders picked with `showDirectoryPicker` return a `FileSystemDirectoryHandle`, which can be stored in IndexedDB and re-authorized later (`queryPermission` / `requestPermission`, the latter needs a click).
- Folders picked with the `<input webkitdirectory>` fallback give only `File` objects, which cannot be stored. These favorites are kept but need the folder chosen again after a reload.

**Steps**

1. **Persist all favorites** — `src/services/configStorage.ts`
   - `saveConfig` stores every favorite, including `sourceType: 'local'`, and no longer rewrites `defaultFolderId`.
   - The storage key stays `foldary.config.v1`; the schema is unchanged (`sourceType` is already validated on load), so existing saved configs and `config.json` files keep working.
2. **Store directory handles** — new `src/services/handleStore.ts`
   - Small IndexedDB wrapper: `saveHandle(id, handle)`, `loadHandle(id)`, `deleteHandle(id)`, `clearHandles()`. Every call is wrapped in try/catch and degrades to "no handle" when IndexedDB is unavailable.
3. **Split scanning from picking** — `src/services/fileProvider.ts`
   - Extract `scanDirectoryHandle(handle, idPrefix)` from `tryPickDirectoryWithNativeApi`; the picker returns the handle alongside the entries.
   - Add `getHandlePermission(handle, { request })` and `resolveSubdirectoryHandle(root, subpath)`.
4. **Restore on startup and track availability** — `src/App.tsx`
   - New runtime state `localStatus: Record<id, 'loading' | 'ready' | 'needs-permission' | 'needs-remount'>` (not persisted).
   - On load, for each local favorite: load its handle → if permission is already granted, rescan (`ready`); if not, `needs-permission`; if there is no handle, `needs-remount`.
   - Native mounts save their handle under the new favorite id. Pinning a subfolder of a native mount resolves and saves the subfolder's own handle.
   - Removing a favorite deletes its handle and its `localFolders` entry (also fixes **L2**). Reset Workspace clears all handles.
5. **Reconnect UI** — `src/components/FileGrid.tsx`
   - When the active folder is local and not `ready`, the grid shows a state instead of "This folder is empty": "Checking folder access…" while loading, **Reconnect folder** (requests permission, then rescans) or **Choose folder again** (opens the picker and refills the *same* favorite, keeping its id, sort and Default status). Light and dark variants included.
6. **Verify**
   - `npm run lint` and `npm run build` pass.
   - Playwright check in Chromium: mount a folder through the fallback input, set it as Default, reload → app opens on that folder in the "Choose folder again" state, not a demo folder; demo folders still behave as before.

**Out of scope** (tracked separately): native Tauri filesystem access (**H2**), `sourceType` in `config.json` export (**H3**).

### Implementation

| File | Change |
|------|--------|
| `src/services/configStorage.ts` | `saveConfig` persists all favorites; no longer rewrites `defaultFolderId` |
| `src/services/handleStore.ts` (new) | IndexedDB store for directory handles (`foldary.handles`), fail-soft |
| `src/services/fileProvider.ts` | `scanDirectoryHandle`, `getHandlePermission`, `resolveSubdirectoryHandle`; picker returns its handle |
| `src/types/foldary.ts` | `LocalFolderStatus` runtime type |
| `src/App.tsx` | Startup restore, handle save on mount/pin, refill-in-place, cleanup on remove (**L2**) and reset |
| `src/components/FileGrid.tsx` | Loading / Reconnect / Choose-again state, light + dark |

### Ready-to-close check

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ 0 errors |
| `npm run build` | ✅ built |
| Fallback picker: mount → set Default → reload → "Choose folder again" → refill same favorite | ✅ Playwright |
| Native picker (OPFS handle): mount → set Default → reload → auto-restored, handle in IndexedDB | ✅ Playwright |
| Imported local favorite with no handle → remount state; demo default unaffected | ✅ Playwright |
| Light and dark screenshots of new state | ✅ checked |
| `config.json` keys unchanged (backwards compatible) | ✅ |
| "Reconnect folder" permission prompt (`needs-permission`) | 🟡 Not automatable headless (test handles are always granted); needs a manual check in Chrome/Edge |

---

## H3 — `config.json` export drops `sourceType`

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#2](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/2) |
| 📝 Proposal | ✅ | See Proposal below |
| 🔧 Implementation | ✅ | See Implementation below |
| ✅ Ready-to-close check | ✅ | See Ready-to-close check below |
| 🏁 Closed | ✅ | Merged to `main` as `fc49c82` |

### Problem

`exportConfigJsonString` (`src/services/configStorage.ts`) writes each favorite without `sourceType`. On import, `validateAndNormalizeConfig` defaults a missing `sourceType` to `'demo'`. So exporting a config that contains a mounted folder (or a pinned subfolder of one) and importing it again turns those favorites into demo folders. A demo folder with an unknown id has no entries, so the user sees an empty folder with no way to reconnect it. If that favorite was the Default Folder, the app opens into an empty folder.

Since H1, local favorites persist in `localStorage`, so they now always reach the export.

### Proposal

1. **Export `sourceType`** in `exportConfigJsonString` for every favorite. This adds a key and removes none, so older Foldary builds can still read the file.
2. **Infer `sourceType` for files exported before this fix** in `validateAndNormalizeConfig`. When the key is missing:
   - `'demo'` if the favorite has a `baseDemoId` or its id is a built-in demo folder (`fav_projects`, `fav_downloads`, `fav_invoices`);
   - otherwise `'local'`, because every favorite the app creates without those markers is a mounted folder or a pinned subfolder of one.
   An explicit `sourceType` is used as given, as today.
3. **Clean up stale handles on import** (`src/App.tsx`, `handleImportConfig`): delete the stored directory handle and loaded entries for any local favorite that is not in the imported config. Imported local favorites go through the H1 restore path: they reopen on their own when the same browser still holds their handle, and otherwise show "Choose folder again".
4. **Verify**
   - `npm run lint` and `npm run build` pass.
   - Playwright in Chromium:
     - Round trip: mount a folder, set it as Default, export, reset the workspace, import. The favorite comes back as local and the Default, showing "Choose folder again" rather than an empty folder.
     - A legacy file with no `sourceType`: demo favorites stay demo and the others become local.
     - The default demo config still imports unchanged.

**Out of scope**: native Tauri filesystem paths (**H2**).

### Implementation

| File | Change |
|------|--------|
| `src/services/configStorage.ts` | Export writes `sourceType`; import infers it when missing (`resolveSourceType`: `baseDemoId` or built-in demo id → `demo`, else `local`) |
| `src/App.tsx` | `handleImportConfig` drops entries, status, refs and the IndexedDB handle of local favorites not in the imported config |

### Ready-to-close check

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ 0 errors |
| `npm run build` | ✅ built |
| Exported JSON has `sourceType` (`local` for the mount, `demo` for the 3 demo folders) | ✅ Playwright |
| Round trip: mount → set Default → export → Reset Demo → import → local + Default, "Choose this folder again" | ✅ Playwright |
| Legacy file without `sourceType`: demo root and `baseDemoId` pin → `demo`; mount and its pin → `local` | ✅ Playwright |
| Local favorites missing from the imported file are dropped | ✅ Playwright |
| Default demo config imports unchanged | ✅ Playwright |
| H1 regression suite | ✅ 13/13 Playwright |
| `config.json` backwards compatible (key added, none removed) | ✅ |

---

## H2 — Desktop build has no native filesystem layer

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#3](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/3) |
| 📝 Proposal | ✅ | See Proposal below |
| 🔧 Implementation | ✅ | See Implementation below |
| ✅ Ready-to-close check | ✅ | Ready, pending the owner's merge and a manual Windows run |
| 🏁 Closed | ✅ | Merged 2026-11-28 (`18da9af`) |

### Problem

The Tauri shell (`src-tauri/`) only runs the web bundle. It registers no commands or plugins, so the desktop app behaves exactly like the browser proof of concept:

- Folders are mounted through the WebView's browser APIs. Paths are shown as fake `Local\<name>\…` strings, and "Copy path" copies a path that does not exist on disk.
- There is no way to open a file with its default app or show it in Explorer, the core job of a launcher.
- Access after a restart depends on WebView2's File System Access permission state (H1), not on the real path.
- `tauri.conf.json` sets `csp: null`, so the WebView runs with no Content Security Policy.
- `capabilities/default.json` grants only `core:default`. That is fine, but nothing in the app is scoped either.

### Proposal

The web build keeps working unchanged. Every native path is behind an `isNativeShell()` check, and UI that needs it is hidden in the browser so no button is dead.

1. **Rust commands with a folder allowlist** (`src-tauri/src/`)
   - `pick_folder()`: opens the OS folder dialog (`tauri-plugin-dialog`, called from Rust) and adds the chosen folder to an allowlist of roots. The allowlist is saved to `allowed_roots.json` in the app data dir, so it survives restarts.
   - `scan_folder(path)`: walks the folder recursively. It returns name, relative path, is-folder, size, real modified time and hidden flag (dot-prefix, plus the Windows hidden attribute). It keeps the existing limits: depth 8, 2,500 entries, and skipping `node_modules` and `.git`.
   - `read_text_snippet(path, max_bytes)` and `read_file_bytes(path, max_bytes)`, for text and image previews.
   - `open_path(path)` and `reveal_path(path)`: open with the default app, or show in Explorer (`tauri-plugin-opener`, called from Rust).
   - `forget_folder(path)`: removes a root from the allowlist when its favorite is removed.
   - Every command canonicalizes the path and refuses anything outside an allowed root, so the WebView cannot read or open arbitrary files. No dialog, opener or fs permissions are granted to JavaScript.
2. **Frontend bridge**, new `src/services/nativeBridge.ts`
   - `isNativeShell()` plus typed wrappers around `invoke` (`@tauri-apps/api`).
   - `scanNativeFolder()` converts results into `FileEntry` items with real `fullPath`s.
   - UI components never call `invoke` directly (AGENTS.md §3).
3. **Types and config** (`src/types/foldary.ts`, `src/services/configStorage.ts`)
   - `FavoriteFolder.nativePath?: string`: the absolute folder path for desktop favorites.
   - `FileEntry.nativePath?: string`: the absolute file path.
   - The validator keeps `nativePath` when it is a string, and the export writes it. This only adds a key, so older `config.json` files and builds keep working; `sourceType` stays `'local'`.
4. **App wiring** (`src/App.tsx`)
   - In the desktop shell, "Mount local folder" and "Choose folder again" call `pick_folder`.
   - Startup restore rescans favorites that have a `nativePath`. A missing or disallowed folder shows the existing "Choose folder again" state.
   - Pinned subfolders get `nativePath = root + subpath`.
   - Removing a favorite calls `forget_folder` when no other favorite still uses that root.
5. **Open actions** (`ContextMenu.tsx`, `PreviewPane.tsx`, `App.tsx`, `SettingsModal.tsx`), shown only for entries with a `nativePath`
   - **Open**: default app. **Show in Explorer**: reveal.
   - `Ctrl+Enter` opens the selected file. It is added to the shortcuts reference.
   - The preview reads text and images through the bridge, revoking object URLs as today.
6. **Security config** (`src-tauri/tauri.conf.json`, `capabilities/default.json`)
   - Replace `csp: null` with a strict policy:
     - `default-src 'self'`
     - `img-src 'self' blob: data:`
     - `media-src 'self' blob:`
     - `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`
     - `font-src 'self' https://fonts.gstatic.com`
     - `connect-src 'self' ipc: http://ipc.localhost`
   - Capabilities stay `core:default`, with the plugin permissions not exposed to JavaScript.
7. **Verify**
   - `npm run lint` and `npm run build` pass.
   - `cargo check` and `cargo test` in `src-tauri/`, with unit tests for the allowlist and path checks (outside a root, `..` traversal) and for the scan (hidden files, skipped folders, limits).
   - Playwright with a stubbed Tauri `invoke`: mount, restore after reload, pin a subfolder, Open/Reveal calls, real path in "Copy path", and web mode unchanged (no native buttons).
   - An actual Windows desktop run is manual: it needs the release workflow or a Windows machine.

**Out of scope**: bundling fonts for offline use, a file-system watcher or live refresh, grid virtualization (**M2**), and folder dates for the browser picker (**M1**; native scans get real dates here).

### Implementation

| Area | Files | What changed |
|------|-------|--------------|
| Allowlist | `src-tauri/src/roots.rs` | Roots the user picked are saved to `allowed_roots.json`. `resolve()` canonicalizes with `dunce` and refuses paths outside a root (`..`, symlink escapes and shared-prefix siblings included) |
| Scan | `src-tauri/src/scan.rs` | Recursive walk: depth 8, 2,500 entries, skips `node_modules`/`.git`, never follows symlinks, hidden = dot-prefix, Windows hidden attribute or hidden parent; sets a `truncated` flag |
| Commands | `src-tauri/src/lib.rs` | `pick_folder`, `scan_folder`, `read_text_snippet`, `read_file_bytes` (binary IPC response, size cap), `open_path`, `reveal_path`, `sync_folders`. Dialog and opener plugins are used from Rust only |
| Security | `src-tauri/tauri.conf.json` | Strict CSP replaces `csp: null`. Capabilities stay `core:default` |
| Bridge | `src/services/nativeBridge.ts` | `isNativeShell()` and typed `invoke` wrappers. UI never calls `invoke` directly |
| Config | `src/types/foldary.ts`, `src/services/configStorage.ts` | Optional `nativePath` on favorites and entries. Exported, and kept on import only for local favorites |
| App | `src/App.tsx` | Mount, "Choose folder again", restore and pin subfolder use native paths. Remove, import and reset call `sync_folders`. Truncated-scan toast. `Ctrl+Enter` opens |
| UI | `PreviewPane.tsx`, `ContextMenu.tsx`, `SettingsModal.tsx` | Open / Show in Explorer (desktop only), previews through the bridge with object URLs revoked, shortcut listed |
| Lockfile | `src-tauri/Cargo.lock` | Committed for reproducible builds |

**Deviation from proposal:** `forget_folder(path)` became `sync_folders(keep)`. The frontend sends every path still in use, and the shell drops roots that none of them cover. This also handles config import and workspace reset, which a per-path call missed.

### Ready-to-close check

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ |
| `npm run build` | ✅ |
| `cargo check` | ✅ |
| `cargo test` (allowlist + scan) | ✅ 10/10 |
| Playwright, stubbed Tauri (mount, preview, Open/Reveal, Ctrl+Enter, pin, restore, remove→sync, remount) | ✅ 23/23 |
| Playwright web mode: no native actions shown | ✅ |
| H1 / H3 regressions | ✅ 13/13 · 14/14 |
| Light + dark screenshots | ✅ |
| Real Windows desktop run | ⏳ Manual, needs the release workflow or a Windows machine |

## M1 — Browser-picker folders are always dated "now"

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#4](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/4) |
| 📝 Proposal | ✅ | See Proposal below |
| 🔧 Implementation | ✅ | See Implementation below |
| ✅ Ready-to-close check | ✅ | Ready, pending the owner's merge |
| 🏁 Closed | ✅ | Merged 2026-11-28 (`cf6724f`) |

### Problem

`scanDirectoryHandle` (`src/services/fileProvider.ts`) is used both when you mount a folder with `showDirectoryPicker` and when you reconnect one on startup. It gives every folder `dateModified: Date.now()`, because the File System Access API exposes no folder timestamps. As a result:

- Every folder shows "Just now" in the grid and the scan time in the preview.
- Every folder passes every *Recently modified* filter (1, 7, 30 and 365 days), so "Last 1 day" is full of folders whose contents are years old.
- Under *Recent* sort, all folders tie at the top, whatever their age.
- The `<input webkitdirectory>` fallback already dates a folder by its newest file. The two pickers disagree for the same folder.

A smaller version of the same problem: a native (Tauri) entry with no readable time falls back to `Date.now()` in `nativeBridge.ts`, and the file pickers do the same when `file.lastModified` is 0.

### Proposal

1. **Folder date = newest item inside** (`fileProvider.ts`, `scanDirectoryHandle`)
   - Create folder entries with `dateModified: 0` (unknown).
   - After the walk, roll dates up: visit folders deepest-first and set each to the newest `dateModified` of its direct children. Child folders have already been rolled up, so this covers all descendants.
   - This matches what the fallback picker does today, so both pickers agree.
2. **Unknown dates are not "now"**
   - Use `0` for unknown in all three adapters:
     - an empty folder in the browser picker
     - a file with no `lastModified`
     - a native entry with no readable time (`nativeBridge.ts`)
   - `formatRelativeTime(0)` returns `—`, and `formatExactDate(0)` returns `Unknown`, in the grid and the preview.
   - Recency filters already exclude `0`: it is older than any cutoff. That is correct, because nothing shows the item changed recently.
   - *Recent* sort places unknown dates last (descending) or first (ascending), the same as the oldest items.
3. **Verify**
   - `npm run lint` and `npm run build` pass.
   - Playwright with a mocked `showDirectoryPicker`. The tree has an old nested folder, a recent folder and an empty folder. Check:
     - folder dates equal their newest descendant
     - the empty folder shows `—` and is excluded from "Last 7 days"
     - *Recent* sort puts the recent folder first
     - reconnecting on startup gives the same dates
   - The fallback picker gives the same folder dates as the native picker for the same tree.
   - H1, H2 and H3 regression tests still pass.

**Out of scope**:
- Real folder timestamps in the browser. The API has none; the desktop shell already reports them (H2).
- Scan caps and virtualization (**M2**).
- Differences in how hidden files are detected (**M4**).

### Implementation

| Area | Files | What changed |
|------|-------|--------------|
| Roll-up | `src/services/fileProvider.ts` | New `rollUpFolderDates()`. `scanDirectoryHandle` creates folders with `dateModified: 0` and rolls the dates up deepest-first after the walk |
| Unknown dates | `src/services/fileProvider.ts`, `src/services/nativeBridge.ts` | `isUnknownDate()`. `formatRelativeTime(0)` returns `—` and `formatExactDate(0)` returns `Unknown`. All `Date.now()` fallbacks for a missing time are now `0` |

There are no UI component changes. The grid and preview already call the formatters.

### Ready-to-close check

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ |
| `npm run build` | ✅ |
| Playwright: folder dates match their newest descendant, empty folder shows `—` / `Unknown`, *Recent* order, "Last 7 days" filter, same dates after reconnecting, fallback picker gives the same dates | ✅ 18/18 |
| H1 / H2 / H3 regressions, web mode shows no native actions | ✅ 13/13 · 23/23 · 14/14 · 1/1 |
| Light + dark screenshots | ✅ |

## M2 — Scan limits leak, fallback picker is unlimited, grid is not virtualized

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#5](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/5) |
| 📝 Proposal | ✅ | See Proposal below |
| 🔧 Implementation | ✅ | See Implementation below |
| ✅ Ready-to-close check | ✅ | Ready, pending the owner's merge |
| 🏁 Closed | ✅ | Merged 2026-11-28 (`229f253`) |

### Problem

The desktop scan (`src-tauri/src/scan.rs`, H2) enforces its limits. The two browser paths in `src/services/fileProvider.ts` do not:

- **The cap leaks.** `scanDirectoryHandle` checks `entries.length > 2500` only when it *enters* a folder. One folder with 10,000 files adds all 10,000, and sibling folders keep adding after the cap.
- **Depth is off by one.** The browser scan stops at `depth > 8`, which lists 9 levels. The desktop scan lists 8.
- **The fallback picker has no limits.** `convertFileListToEntries` (`<input webkitdirectory>`) has no cap or depth limit, and it does not skip `node_modules` or `.git`. Picking a project folder can produce hundreds of thousands of entries.
- **No feedback.** Browser scans never say they were cut short. Only the desktop shell shows the "only the first N items" toast.
- **The grid renders every row.** `FileGrid.tsx` mounts one `<tr>` per entry. Several thousand rows make typing in search, changing sort and ↑/↓ visibly slow. It also uses `scrollIntoView`, which can leave the selected row under the sticky header.

### Proposal

1. **One set of limits** (`src/services/fileProvider.ts`)
   - Export `SCAN_LIMITS = { maxDepth: 8, maxEntries: 2500, skippedFolders: ['node_modules', '.git'] }`.
   - A comment notes that the values mirror `scan.rs`.
   - `ScannedDirectory` gains `truncated: boolean`.
2. **`scanDirectoryHandle`**
   - Check the cap before *every* push. Once the cap is hit, set `truncated` and stop the walk.
   - Recurse only while `depth + 1 < maxDepth`, matching Rust.
3. **`convertFileListToEntries`** (fallback picker)
   - Drop files under a skipped folder or deeper than `maxDepth`.
   - Before adding a file, count the ancestor folders it still needs. If they don't fit under the cap, stop and set `truncated`.
   - The browser still hands over the full `FileList`; that cannot be avoided. Entries, sorting and rendering stay bounded.
4. **Feedback** (`src/App.tsx`)
   - Generalize `reportNativeScan` to `reportTruncatedScan(name, count, truncated)`.
   - Call it from every mount, refill and reconnect path, browser and desktop alike.
5. **Grid virtualization** (`src/components/FileGrid.tsx`), written in-house with no new dependency
   - Rows are a fixed 38px. Lists with more than 150 rows render only the visible window plus 12 rows of overscan, with spacer rows above and below so the scrollbar keeps its real size.
   - Smaller lists render exactly as today.
   - The visible window is recomputed on scroll and on resize (`ResizeObserver`).
   - Keyboard scroll sync scrolls by row index. A row that is not rendered can still be brought into view, and the selected row clears the sticky header.
   - The table gets `aria-rowcount`, and each row gets `aria-rowindex`, so screen readers know the real size.
6. **Verify**
   - `npm run lint` and `npm run build` pass. `cargo test` is unchanged.
   - Playwright with a mocked `showDirectoryPicker`:
     - one folder of 3,000 files lists exactly 2,500 and shows the "large folder" toast
     - a 12-level tree lists 8 levels
     - `node_modules` is skipped
   - Fallback picker on a disk fixture: the same cap, depth and skip results.
   - Grid with 2,500 entries:
     - fewer than 100 `<tr>` in the DOM
     - scrolling to the bottom shows the last item
     - `End`-style ↓ navigation keeps the selected row visible and not under the header
     - search filtering stays responsive
   - H1, H2, H3 and M1 regression tests still pass. Light and dark screenshots.

**Out of scope**:
- Raising the cap or paging past it.
- A cancellable or progressive scan UI.
- Hidden-file detection (**M4**).

### Implementation

| Area | Files | What changed |
|------|-------|--------------|
| Limits | `src/services/fileProvider.ts` | New `SCAN_LIMITS` (mirrors `scan.rs`). `ScannedDirectory.truncated` |
| Handle scan | `src/services/fileProvider.ts` | `scanDirectoryHandle` checks the cap before every entry, stops and sets `truncated` when it is hit, and recurses only while `depth + 1 < maxDepth` |
| Fallback picker | `src/services/fileProvider.ts` | `convertFileListToEntries` applies the same cap, depth and skip rules. Folders above a dropped file are still listed when in range (with an unknown date), so a folder that only holds out-of-range items shows up as it does in the other scans |
| Feedback | `src/App.tsx` | `reportNativeScan` became `reportTruncatedScan` and runs on every mount, refill and reconnect path: browser handle, fallback picker, startup restore and desktop |
| Grid | `src/components/FileGrid.tsx` | In-house virtualization over 150 rows (38px pitch, 12 rows overscan, spacer rows, scroll + `ResizeObserver`). Selection scrolls by row index and clears the sticky header. `aria-rowcount` / `aria-rowindex` |

One deviation from the proposal: the fallback picker also lists in-range folders whose contents are all past the limits. The first test run showed `L8` missing there while the handle scan listed it.

### Ready-to-close check

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ |
| `npm run build` | ✅ |
| `cargo test` | ✅ 10/10 (unchanged) |
| Playwright, handle picker: 3,000 files list exactly 2,500 with the toast; 12-level tree lists 8 levels; `node_modules` skipped | ✅ |
| Playwright, fallback picker on disk fixtures: same cap, depth and skip results | ✅ |
| Grid with 2,500 rows: under 100 `<tr>` in the DOM, 38px pitch, bottom and mid-list scroll render the right rows, ↓×60 / ↑×30 keep the selection visible below the header, search settles in under 1s | ✅ 24/24 total |
| H1 / H2 / H3 / M1 regressions, web mode shows no native actions | ✅ 13/13 · 23/23 · 14/14 · 18/18 · 1/1 |
| Light + dark screenshots | ✅ |

## M3 — "Open Containing Folder" silently turns off *Include subfolders* for good

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#6](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/6) |
| 📝 Proposal | ✅ | See Proposal below |
| 🔧 Implementation | ✅ | See Implementation below |
| ✅ Ready-to-close check | ✅ | Ready, pending the owner's merge |
| 🏁 Closed | ✅ | Merged 2026-11-28 (`c5f32aa`) |

### Problem

The context-menu action *Open Containing Folder* (`src/App.tsx`, `onOpenContainingFolder`) runs `setConfig({ ...prev, includeSubfolders: false })`.

- `includeSubfolders` is a **global, saved** setting: it goes to `localStorage` and into the exported `config.json`.
- One click on a menu item therefore changes the scope for every folder and every later session. Nothing says so. The only hint is the toolbar label changing to *Current Folder Only*.
- Switching to another favorite, going up a folder or reloading does not bring the scope back. The user has to find the *Include subfolders* switch and turn it on again.
- The action also loses its place: the file the menu was opened on is not selected in the folder that opens.

### Proposal

1. **A temporary scope, not a saved one** (`src/App.tsx`)
   - New session-only state: `scopeOverride: { folderId: string; subpath: string } | null`. It is not saved and never reaches `config.json`.
   - The scope in use becomes `includeSubfolders = config.includeSubfolders && !overrideMatches`, where `overrideMatches` means the override's folder and subpath equal the active folder and `currentSubpath`.
   - That one value replaces `config.includeSubfolders` everywhere it is read: `filterAndSortEntries`, `computeCategoryCounts`, `Sidebar` and `SortToolbar`.
   - The override ends by itself on any navigation (another favorite, breadcrumb, Backspace, drill-in), because the folder or subpath no longer matches. The navigation code does not need to change.
2. **Open Containing Folder** (`src/App.tsx`, `src/components/ContextMenu.tsx`)
   - The callback receives the whole entry, not just `parentPath`.
   - It navigates to `entry.parentPath`, sets the override only when subfolders are on (otherwise the scope is already *Current Folder Only*), and selects the entry so the file is highlighted and scrolled into view.
   - It no longer calls `setConfig`.
   - The toast says what happened: `Showing "<folder>" only`.
3. **Scope toggles** (sidebar switch and toolbar button)
   - Toggling flips the scope that is *in use* and clears the override. While the override is active, one click turns subfolders back on, which is what the label promises.
   - These toggles still save the setting, as before. Only the context-menu action stops saving.
4. **Verify**
   - `npm run lint` and `npm run build` pass.
   - Playwright on the demo workspace:
     - With subfolders on, *Open Containing Folder* on a nested file opens its folder, shows *Current Folder Only*, and selects the file.
     - `config.includeSubfolders` in `localStorage` stays `true`.
     - After a reload, or after switching favorite, going up or using the breadcrumb, the scope is *Include Subfolders* again.
     - While the override is active, the toolbar button and the sidebar switch each restore subfolders with one click, and that choice is saved.
     - With subfolders off, the action opens the folder and the scope stays off.
     - Export `config.json` after the action: `includeSubfolders` is unchanged.
   - H1, H2, H3, M1 and M2 regressions pass. Light and dark screenshots.

**Out of scope**:
- A per-folder saved scope.
- Other context-menu actions.

### Implementation

| Area | Files | What changed |
|------|-------|--------------|
| Temporary scope | `src/App.tsx` | New session-only `scopeOverride { folderId, subpath }`. The scope in use is `config.includeSubfolders && !scopeOverrideActive`, and it feeds `filterAndSortEntries`, `computeCategoryCounts`, `Sidebar` and `SortToolbar`. An effect clears the override as soon as the folder or subpath no longer matches |
| Scope toggles | `src/App.tsx` | New `handleToggleIncludeSubfolders`, shared by the sidebar switch and the toolbar button. It flips the scope in use, clears the override and saves, as before |
| Open Containing Folder | `src/App.tsx`, `src/components/ContextMenu.tsx` | The callback receives the whole entry. It navigates, sets the override only when subfolders are on, selects the file and shows `Showing "<folder>" only`. It no longer calls `setConfig` |
| Selection scroll | `src/components/FileGrid.tsx` | The scroll-to-selection effect also runs when `currentSubpath` changes, so the file picked by the action is scrolled into view in the new folder |

One addition to the proposal: the `FileGrid.tsx` dependency change. Without it, the selected file would not scroll into view when its id was already selected before the folder changed.

### Ready-to-close check

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ |
| `npm run build` | ✅ |
| Playwright: the action opens the folder, shows *Current Folder Only*, turns the sidebar switch off, selects the file and names the folder in the toast | ✅ |
| Saved `includeSubfolders` and exported `config.json` stay `true` after the action | ✅ |
| Scope comes back after Backspace, the breadcrumb, switching favorite and reload. Re-entering the folder does not bring the override back | ✅ |
| Toolbar button and sidebar switch each restore subfolders in one click and save it | ✅ |
| With subfolders off, the action keeps *Current Folder Only*, and it stays off after navigating | ✅ 22/22 total |
| H1 / H2 / H3 / M1 / M2 regressions, web check | ✅ 13/13 · 23/23 · 14/14 · 18/18 · 24/24 · 1/1 |
| Light + dark screenshots | ✅ |

## M4 — Hidden-file detection differs between the desktop scan and the browser pickers

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#7](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/7) |
| 📝 Proposal | ✅ | See Proposal below |
| 🔧 Implementation | ✅ | See Implementation below |
| ✅ Ready-to-close check | ✅ | Ready, pending the owner's merge |
| 🏁 Closed | ✅ | Merged 2026-11-28 (`438b184`) |

### Problem

*Show hidden files* hides entries whose `isHidden` is true. Each of the three scanners sets that flag its own way, so the same folder shows different files depending on how it was opened.

| Scanner | Name starts with `.` | Inside a hidden folder | Windows *Hidden* attribute |
|---------|----------------------|------------------------|----------------------------|
| Desktop, `src-tauri/src/scan.rs` | ✅ | ✅ inherited from the parent | ✅ |
| Browser folder handle, `scanDirectoryHandle` | ✅ | ❌ | ❌ |
| Browser fallback picker, files (`convertFileListToEntries`) | ✅ | ✅ any `.` segment | ❌ |
| Browser fallback picker, folders (`ensureFolder`) | ✅ | ❌ | ❌ |

What the user sees with *Show hidden files* off and *Include subfolders* on:
- **Folder-handle picker** (Chrome, Edge): everything inside a hidden folder is listed. For example, `.config/settings.json` or `.vscode/launch.json` show up even though `.config` itself is hidden. The sidebar counts include them too.
- **Fallback picker** (Firefox, Safari): files inside `.config` are hidden, but a subfolder such as `.config/nested/` is still listed.
- **Desktop**: all of it is hidden, which is the intended behavior.

The Windows *Hidden* attribute cannot be read from a browser: neither `File` nor the File System Access API exposes it. That part of the gap cannot be closed in web mode.

### Proposal

1. **One rule for the browser** (`src/services/fileProvider.ts`)
   - New exported helper `isHiddenEntryPath(entryPath: string): boolean`. It is true when any `/`-separated segment starts with `.`. This is the same as the desktop rule without the attribute check, because a hidden parent makes everything under it hidden.
2. **Use it in both browser scanners**
   - `scanDirectoryHandle`: replace `name.startsWith('.')` with the helper on the entry path, for folders and files.
   - `convertFileListToEntries`: use the helper in `ensureFolder` (on the folder path built so far) and for files.
3. **Document the remaining gap**
   - A comment on the helper and on `has_hidden_attribute` in `scan.rs` says the browser cannot see the Windows attribute, so web mode only uses the dot rule.
   - The desktop scan keeps its current behavior. No Rust change.
4. **Verify**
   - `npm run lint` and `npm run build` pass. `cargo test` is unchanged.
   - Playwright on the same tree through both browser pickers (mocked `showDirectoryPicker`, and the fallback input on a disk fixture). The tree holds `.config/settings.json`, `.config/nested/deep.txt`, `.env`, `docs/.draft.md` and visible files.
   - With *Show hidden files* off, both pickers list exactly the same visible set, with no hidden entry and no item inside a hidden folder. The sidebar counts match.
   - With it on, both pickers list the full tree, the same set as each other.
   - H1, H2, H3, M1, M2 and M3 regressions pass. Light and dark screenshots.

**Out of scope**:
- Reading the Windows *Hidden* attribute in web mode. No browser API exposes it.
- Changing what the desktop scan treats as hidden.
- A user-defined hide list, such as `Thumbs.db` or `desktop.ini`.

### Implementation

| Area | Files | What changed |
|------|-------|--------------|
| Shared rule | `src/services/fileProvider.ts` | New `isHiddenEntryPath(entryPath)`: true when any path segment starts with `.` |
| Folder-handle scan | `src/services/fileProvider.ts` | `scanDirectoryHandle` uses the helper on the entry path, for folders and files |
| Fallback picker | `src/services/fileProvider.ts` | `convertFileListToEntries` uses the helper for files and in `ensureFolder` (on the folder path built so far) |
| Desktop note | `src-tauri/src/scan.rs` | Comment only: browsers cannot read the Windows attribute, so web mode uses the dot rule alone. No behavior change |

### Ready-to-close check

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ |
| `npm run build` | ✅ |
| `cargo test` | ✅ 10/10 (unchanged) |
| Same M4 test on the code before the fix | ❌ 9 failures, as described in Problem: the folder-handle picker leaked `settings.json`, `nested` and `deep.txt`; the fallback picker leaked `nested` |
| Playwright, both pickers on the same tree: hidden off lists exactly the 5 visible items with sidebar *All* = 5; hidden on lists all 11 with *All* = 11; exactly the hidden entries are dimmed; both pickers give the same sets | ✅ 16/16 |
| H1 / H2 / H3 / M1 / M2 / M3 regressions, web check | ✅ 13/13 · 23/23 · 14/14 · 18/18 · 24/24 · 22/22 · 1/1 |
| Light + dark screenshots | ✅ |

## M5 — Single-word search matches too much and is not ranked

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#8](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/8) |
| 📝 Proposal | ✅ | See Proposal below |
| 🔧 Implementation | ✅ | See Implementation below |
| ✅ Ready-to-close check | ✅ | See below |
| 🏁 Closed | ✅ | Merged 2026-11-28 (`93220ef`) |

### Problem

`matchesQuery` in `src/services/fileProvider.ts` accepts an entry when every word of the query is in its name or relative path. For a single word it also accepts any name that contains the letters **in order, anywhere** (a subsequence match). That fuzzy match always runs, not only when nothing else matches. Results are then sorted only by the column sort.

Measured on the demo workspace (40 entries, every folder, subfolders included):

| Query | Results | Contain the text | Fuzzy-only extras |
|-------|---------|------------------|-------------------|
| `rep` | 14 | 4 | `hero_banner.png`, `foldary_logo_proof.webp`, `launcher_demo_capture.mp4`, `release_v0.2_assets.zip`, `systems_craft_ep42.mp3`, `fluent_grid_reference.jpg`, `rust_async_patterns_2026.pdf`, `INV-2026-09_HardwareUpgrade.pdf`, `workstation_receipt_photo.jpg`, `2025_receipts_backup.7z` |
| `mp4` | 3 | 2 | `systems_craft_ep42.mp3` |
| `png` | 4 | 2 | `layout_blueprint.jpg`, `2026_Expenses_Ledger.csv` |
| `note` | 3 | 2 | `launcher_demo_capture.mp4` |
| `arch` | 2 | 1 | `workstation_receipt_photo.jpg` |

Consequences:
- Most results for a short word are unrelated, and longer names in a real folder match almost any three letters.
- No ranking: with the default *Recent* sort, a file named exactly like the query can sit under newer unrelated hits. A file that only matches because its **folder** name contains the word ranks the same as a name match.
- **Enter** opens the selected row. When the earlier selection still matches, it stays selected, so Enter does not open the best match.
- Nothing tells the user that a result is a loose match.

### Proposal

1. **Match tiers** (`src/services/fileProvider.ts`)
   - Replace the yes/no matcher with `queryMatchTier(entry, query)`, which returns:
     - **4 word start**: every query word starts a word in the name. A word starts at the start of the name, after `_ - . space`, or at a lower-to-upper case change. For example, `report` in `Q4_Report.pdf`.
     - **3 name**: every word is somewhere in the name.
     - **2 path**: every word is in the name or the relative path, and at least one is only in the path.
     - **1 fuzzy**: single-word query, letters in order within the name.
     - **0**: no match.
   - Keep `matchesQuery` as a wrapper (tier > 0), so other callers do not change.
2. **Fuzzy only as a fallback**
   - New shared helper `matchQueryInScope(entries, query)`. It works on the folder's entries after scope, hidden and recency filters, before the type filter. It returns each entry's tier and whether fuzzy is in use.
   - Fuzzy matches are kept **only when no entry reaches tier 2 or above**. A typo such as `rprt` still finds `Q4_Report.pdf`, but `rep` no longer pulls in `hero_banner.png`.
   - `filterAndSortEntries` and `computeCategoryCounts` both use the helper, so the sidebar counts always equal what the grid shows.
3. **Ranking with a query**
   - While a query is typed, rows sort by: *Pin folders to top* group first (unchanged), then tier (highest first), then the chosen column sort inside each tier.
   - With no query, sorting is unchanged.
4. **Selection follows the query** (`src/App.tsx`)
   - When the query text changes and is not empty, the first (best) row is selected, so **Enter** opens the top match.
   - Arrow keys work as before.
5. **Say when results are loose** (`src/components/SortToolbar.tsx`)
   - When the fallback is active, the item count reads `N items · close matches`. It is plain muted text, not a pill, with light and dark colors.
6. **Verify**
   - `npm run lint` and `npm run build` pass.
   - Unit checks on the demo data with `tsx`:
     - `rep` gives only the 4 entries that contain it
     - `mp4` excludes `.mp3`, `png` excludes `.jpg` and `.csv`
     - `rprt` falls back to fuzzy and finds `Q4_Report.pdf`
     - tiers come out 4 > 3 > 2 > 1 as defined
     - multi-word queries are unchanged
   - Playwright on the demo workspace:
     - typing `report` puts the word-start name match first under the *Recent* sort
     - Enter after typing opens the top row
     - `rprt` shows *close matches*, and `rep` does not
     - sidebar counts equal the grid
     - Esc clears and the original order comes back
   - All earlier regressions pass (H1, H2, H3, M1, M2, M3, M4). Light and dark screenshots.

**Out of scope**:
- Searching file contents.
- Typo tolerance for multi-word queries.
- Highlighting the matched letters in names.
- Indexing or search across folders that are not open.

### Implementation

| Area | Files | What changed |
|------|-------|--------------|
| Match tiers | `src/services/fileProvider.ts` | `queryMatchTier` returns 4 word start, 3 name, 2 path, 1 fuzzy or 0. `matchesQuery` is kept as `tier > 0` |
| Fuzzy fallback | `src/services/fileProvider.ts` | `matchQueryInScope` drops fuzzy hits whenever any entry reaches tier 2+, and reports `closeMatches`. It runs on the scope + hidden + recency base, before the type filter |
| One code path | `src/services/fileProvider.ts` | New `filterAndSortEntriesWithInfo` returns `{ entries, closeMatches }`. `filterAndSortEntries` wraps it. `computeCategoryCounts` uses the same base and matcher, so sidebar counts equal the grid |
| Ranking | `src/services/fileProvider.ts` | With a query, rows sort by the folders-first group, then tier (highest first), then the column sort |
| Selection | `src/App.tsx` | When the query text changes and is not empty, the top row is selected, so Enter opens the best match |
| Close-match label | `src/components/SortToolbar.tsx` | In fuzzy fallback the count reads `N close matches` (muted mono text with a tooltip). **Change from proposal item 5:** the planned `N items · close matches` was too wide and wrapped the toolbar onto a second line, shifting the grid down. Replacing the word keeps the toolbar on one line |

### Ready-to-close check

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ |
| `npm run build` | ✅ |
| Unit checks on demo data (`tsx`): `rep` 14 → 4, `mp4` excludes `.mp3`, `png` excludes `.jpg`/`.csv`, `rprt` falls back to fuzzy, tiers descend, counts equal the grid for every folder and query | ✅ 18/18 |
| Playwright on demo workspace: `retro`, `png`, `rep` drop unrelated names; `report` gives Reports and Q4_Report.pdf first under *Recent*, then path-only hits; the top row is selected while typing; Enter opens the top match; `rprt` shows the close-match label on the toolbar's first line; sidebar *All* = rows; Esc restores the full list; multi-word path matching unchanged; no page errors | ✅ 17/17 |
| Same M5 test on the code before the fix | ❌ 6 failures, as described in Problem |
| H1 / H2 / H3 / M1 / M2 / M3 / M4 regressions, web check | ✅ 13/13 · 23/23 · 14/14 · 18/18 · 24/24 · 22/22 · 16/16 · 1/1 |
| M2 test flake (rapid arrow keys, React #185) | 🟡 Pre-existing: old code fails 3/8 runs, new code 2/8. Not caused by M5; logged as **M6** |
| Light + dark screenshots | ✅ |

## M6 — Fast arrow keys in a large folder drop a key and throw React error #185

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#9](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/9) |
| 📝 Proposal | ✅ | See Proposal below |
| 🔧 Implementation | ✅ | See Implementation below |
| ✅ Ready-to-close check | ✅ | See below |
| 🏁 Closed | ✅ | Merged 2026-11-28 (`4601f45`) |

### Problem

In a virtualized folder (more than 150 rows), holding or quickly repeating ↓/↑ sometimes skips a row, and the page logs *Minified React error #185 (Maximum update depth exceeded)*. Found during the M5 regressions. The M2 test failed in 2–3 of 8 runs on both the old and the new code.

Repro (production build, 2,500-file folder, click row 1, press ↓ 60 times, repeated 15 times): **7 of 15 rounds ended one row short, with 11 errors.** The development build does not show it, because it is slower.

Cause, from the stack trace and React 19.3 source:
1. Each ↓ calls `setSelectedId` from a keydown handler, which is a sync-lane render.
2. `FileGrid` then sets `container.scrollTop` in a passive effect to keep the row in view.
3. That fires a `scroll` event, and `onScroll={syncView}` calls `setView`, a continuous-lane update.
4. When keys arrive faster than that update renders, the next key's sync commit finishes while the continuous update is still pending. React counts each such commit as a *nested update* and does not reset the counter until a commit leaves no pending work.
5. After 50 commits in a row like this, the next `setState` throws. That is the keydown's `setSelectedId`, so the key is lost and #185 is reported.

Scrolling with the mouse or wheel is not affected: it never mixes with sync keyboard updates at that rate.

### Proposal

1. **Sync the visible window in the same commit** (`src/components/FileGrid.tsx`)
   - Change the keep-selection-in-view effect from `useEffect` to `useLayoutEffect`.
   - After it writes `scrollTop`, call `syncView()` straight away. The rendered rows are then updated inside the keypress's own commit. This also stops a one-frame blank gap at the edge while the window catches up.
2. **Ignore scroll events that change nothing** (`src/components/FileGrid.tsx`)
   - `syncView` keeps the last measured view in a ref and only calls `setView` when scroll position, height or body offset really changed.
   - The scroll event fired by the programmatic scroll in step 1 then finds nothing new and schedules no update, so no work is left pending between keypresses and the counter resets after every commit.
3. **Verify**
   - `npm run lint` and `npm run build` pass.
   - The repro on the production build: 15 rounds of ↓×60 and ↑×30 all land on the right row, with no page errors.
   - Holding ↓ for 300 presses from the first row reaches the 301st row (`aria-rowindex` 302), with the selected row in view below the sticky header.
   - Mouse-wheel scrolling still renders the right rows: top, middle and bottom of the 2,500-row list.
   - The M2 test passes 8 of 8 runs. All other regressions pass (H1, H2, H3, M1, M3, M4, M5). Light and dark screenshots.

**Out of scope**:
- Changing how keys are handled in `App.tsx` (the handler is correct once the throw is gone).
- Making the virtual window size or overscan configurable.

### Implementation

| Area | Files | What changed |
|------|-------|--------------|
| Same-commit sync | `src/components/FileGrid.tsx` | The keep-selection-in-view effect is now `useLayoutEffect` and calls `syncView()` after it adjusts `scrollTop`, so the virtual window updates inside the keypress's own commit |
| Quiet scroll events | `src/components/FileGrid.tsx` | `syncView` compares against `viewRef` (the last measured view) and returns without calling `setView` when nothing changed. The scroll event that follows a programmatic scroll therefore schedules no work |

### Ready-to-close check

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ |
| `npm run build` | ✅ |
| Playwright M6 test, production build, 2,500-file folder: 15 rounds of ↓×60 then ↑×30 land on the right rows, in view; 300 × ↓ reaches `aria-rowindex` 302 in view; the virtual window covers the selection; wheel scrolling fills the viewport at mid-list and reaches the last row; no page errors | ✅ 7/7 |
| Same M6 test on the code before the fix | ❌ 4 failures: 7 of 15 rounds one row short, 300 presses lost 4 keys, React #185 logged |
| M2 test, 8 runs in a row (was failing in 2–3 of 8) | ✅ 8/8 runs clean, 24/24 each |
| H1 / H2 / H3 / M1 / M3 / M4 / M5 regressions, web check | ✅ 13/13 · 23/23 · 14/14 · 18/18 · 22/22 · 16/16 · 17/17 · 1/1 |
| Light + dark screenshots | ✅ |

---

## L1 — Remove unused AI Studio leftovers; move build tools to devDependencies

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#10](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/10) |
| 📝 Proposal | ✅ | See Proposal below |
| 🔧 Implementation | ✅ | See Implementation below |
| ✅ Ready-to-close check | ✅ | See below |
| 🏁 Closed | ✅ | Merged 2026-11-28 (`d753ca4`) |

### Problem

The project was scaffolded in Google AI Studio, and its template is still in the repository even though Foldary uses none of it:

| Leftover | Where | Used? |
|----------|-------|-------|
| `@google/genai` | `dependencies` | No import anywhere |
| `express`, `@types/express` | `dependencies`, `devDependencies` | No server; the `clean` script still deletes a `server.js` that never exists |
| `dotenv` | `dependencies` | No import |
| `motion` | `dependencies` | No import |
| `tsx` | `devDependencies` | No script runs it |
| `autoprefixer` | `devDependencies` | No PostCSS config; Tailwind v4 runs through `@tailwindcss/vite` |
| `esbuild` | `devDependencies` | Not imported; Vite 8 builds with Rolldown and only lists esbuild as an optional peer |
| `.env.example` | repo root | Describes `GEMINI_API_KEY` and `APP_URL`, which nothing reads |
| `metadata.json` | repo root | AI Studio app manifest that claims `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` |

`vite`, `@vitejs/plugin-react` and `@tailwindcss/vite` are build tools but sit in `dependencies`. The app ships as a static bundle (web) or inside the Tauri binary, so nothing needs them at run time.

Effect: a slower `npm install` with about a dozen unused packages, a misleading picture of what the app does (Gemini, a server, API keys), and a larger audit surface.

### Proposal

1. **Remove unused packages**: `@google/genai`, `express`, `@types/express`, `dotenv`, `motion`, `tsx`, `autoprefixer`, `esbuild`. Regenerate `package-lock.json` with `npm install`.
2. **Move build tools** `vite`, `@vitejs/plugin-react` and `@tailwindcss/vite` to `devDependencies`. `npm ci` in the release workflow still installs them.
3. **Delete** `.env.example` and `metadata.json`, and drop the `!.env.example` exception from `.gitignore` (`.env*` stays ignored).
4. **Fix the `clean` script** to `rm -rf dist`.
5. **Reword the `vite.config.ts` comment** on the asset-copy plugin. The plugin stays, because the demo workspace loads its images from `/src/assets/images/…`; the comment should say that rather than mention AI Studio's `generate_image`.
6. **Verify**: `npm run lint` and `npm run build` pass; the production build loads with the demo images visible and no console errors; the H1–M6 regression tests still pass; `npm ls` shows no missing peers.

### Out of scope

- The `DISABLE_HMR` switch in `vite.config.ts`. It is off unless the variable is set, costs nothing, and still matters if the project is ever edited in AI Studio again.
- The `@/*` path alias in `vite.config.ts` and `tsconfig.json`. It is unused, but it is ordinary project config rather than an AI Studio leftover.

### Implementation

| Area | Files | What changed |
|------|-------|--------------|
| Packages | `package.json`, `package-lock.json` | Removed `@google/genai`, `express`, `@types/express`, `dotenv`, `motion`, `tsx`, `autoprefixer`, `esbuild`. Moved `vite`, `@vitejs/plugin-react` and `@tailwindcss/vite` to `devDependencies`. `dependencies` is now `@tauri-apps/api`, `lucide-react`, `react` and `react-dom`. The lockfile went from 212 to 87 packages, with no version change for any package that stayed, and it now lists every platform's native Tailwind, Rolldown and Lightning CSS binary |
| Template files | `.env.example`, `metadata.json`, `.gitignore` | Deleted both files; dropped the `!.env.example` exception (`.env*` stays ignored) |
| Scripts | `package.json` | `clean` is now `rm -rf dist` |
| Vite config | `vite.config.ts` | The asset-copy comment now names the demo workspace images instead of AI Studio's `generate_image` |

### Ready-to-close check

| Check | Result |
|-------|--------|
| Clean `npm ci` | ✅ 0 vulnerabilities |
| `npm run lint` | ✅ |
| `npm run build` | ✅ The 3 demo images are copied to `dist/src/assets/images`; no Gemini strings in `dist` |
| Release workflow and `tauri.conf.json` | ✅ `npm ci` installs devDependencies (nothing sets `--omit=dev` or `NODE_ENV=production`); `beforeBuildCommand` is still `npm run build` |
| Playwright L1 test, production build: all 3 demo images served as JPEG, demo grid renders, no failed requests, no console errors | ✅ 6/6 |
| H1 / H2 / H3 / M1 / M2 / M3 / M4 / M5 / M6 regressions, web check | ✅ 13/13 · 23/23 · 14/14 · 18/18 · 24/24 · 22/22 · 16/16 · 17/17 · 7/7 · 1/1 |

---

## L3 — Keyboard and screen-reader access for the grid, context menu and settings

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [#11](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/11) |
| 📝 Proposal | ✅ | See Proposal below |
| 🔧 Implementation | ✅ | See Implementation below |
| ✅ Ready-to-close check | ✅ | See Ready to close below |
| 🏁 Closed | ✅ | Merged 2026-11-28 (`300bce3`) |

### Problem

| Area | What happens today |
|------|--------------------|
| File grid (`FileGrid.tsx`) | Neither the table nor its rows can take focus. ↑/↓/Enter work only because `App.tsx` listens on `window`, so Tab never lands on the grid, nothing shows where keyboard focus is, and a screen reader is never told which row is selected. The table has no accessible name |
| Context menu (`ContextMenu.tsx`) | Opens only on right-click: there is no Shift+F10 or Menu-key equivalent. Focus stays where it was, so the items cannot be reached by keyboard (Tab goes to the page behind the menu). ↑/↓ while the menu is open move the grid selection underneath it instead of the menu highlight. After closing, focus is not returned |
| Settings modal (`SettingsModal.tsx`) | `role="dialog"` and `aria-modal` are set, but opening it does not move focus into it, Tab walks out into the page behind, and closing does not return focus to the button that opened it. The tab strip is a row of plain buttons with no tab semantics |

### Proposal

1. **Grid as one focusable widget**
   - The `<table>` becomes `role="grid"` with `tabIndex={0}`, an `aria-label` naming the folder, and `aria-activedescendant` pointing at the selected row. Each row gets a stable `id` and `aria-selected`. This keeps a single Tab stop and works with virtualization, because the selected row is always scrolled into view and rendered (M6).
   - When the grid has keyboard focus, the selected row shows a 2px accent outline (`#0067C0` light / `#60CDFF` dark). Clicking a row focuses the grid as well.
   - The global ↑/↓/Enter/Space/Backspace shortcuts stay as they are, so the search box keeps driving the grid.
2. **Keyboard-operable context menu**
   - With the grid focused, **Shift+F10** or the **Menu** key opens the menu for the selected row, anchored to that row.
   - On open, focus moves to the first item. ↑/↓ move between items and wrap; Home/End jump to the ends; Enter/Space activate; Esc and Tab close. Items are `tabIndex={-1}` and the menu moves focus itself (Tab closes it, so the menu is never a Tab stop), and separators get `role="separator"`. The menu is labelled "Actions for <name>".
   - While the menu is open, the global grid shortcuts are suspended.
   - On close, focus goes back to where it was before the menu opened.
3. **Settings modal focus management**
   - On open, focus moves into the dialog panel. Tab and Shift+Tab cycle inside it. On close (Esc, ×, or a click on the backdrop), focus returns to the element that opened it.
   - The tab strip uses `role="tablist"` / `tab` / `tabpanel` with `aria-selected` and `aria-controls`, and ←/→ move between tabs.
4. **Verify**
   - Lint and build pass.
   - A Playwright test of the production build covers:
     - Tab reaches the grid
     - `aria-activedescendant` follows ↑/↓
     - Shift+F10 opens the menu with focus on its first item
     - arrows wrap, Esc returns focus to the grid
     - ↑/↓ inside the menu leave the selection alone
     - the settings dialog takes focus, traps Tab both ways and returns focus on close
     - tab arrows switch panels
   - The H1–M6 and L1 regression tests pass, and light and dark screenshots show the focus ring.

### Implementation

| File | Change |
|------|--------|
| `src/components/FileGrid.tsx` | `<table role="grid" tabIndex={0}>` with `aria-label` ("Files in <folder>") and `aria-activedescendant` set to the selected row's `id` (`foldary-row-<index>`) only while that row is rendered. Shift+F10 / Menu key on the grid calls the new `onContextMenuRow` prop, anchored under the selected row. The selected row gets a `group-focus-visible` 2px outline (`#0067C0` / `#60CDFF`) |
| `src/App.tsx` | The global key handler returns early while the settings dialog or the context menu is open, so ↑/↓/Esc there no longer move the grid or clear search. Passes `gridLabel` and `onContextMenuRow` (selects the row, then opens the menu) |
| `src/components/ContextMenu.tsx` | Focus moves to the first item on open and returns to the opener on close. ↑/↓ wrap, Home/End jump, Tab closes. Items are `tabIndex={-1}` with a `focus:` background in both themes; the menu is labelled "Actions for <name>", the header is `aria-hidden`, and separators have `role="separator"` |
| `src/components/SettingsModal.tsx` | `role="dialog"` moved to the panel, which takes focus on open. Tab/Shift+Tab cycle inside it (keydown plus a `focusin` guard), and focus returns to the opener on close. Tabs use `tablist`/`tab`/`tabpanel` with `aria-selected`, `aria-controls` and a single Tab stop; ←/→/Home/End switch tabs. The shortcuts list gains "Shift + F10 / Menu" |

### Ready to close

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ 0 errors |
| `npm run build` | ✅ |
| L3 Playwright test (production build) | ✅ 37/37: Tab reaches grid, `aria-activedescendant` follows ↑/↓, focus outline, Shift+F10 and Menu key open the menu anchored to the row with focus on the first item, wrap/Home/End, ↑/↓ in menu leave the selection alone, Esc and Tab return focus to the grid, Enter activates, right-click menu takes focus, dialog takes focus, Tab/Shift+Tab ×40 stay inside, ←/→ switch tabs and panel, Esc returns focus to the Settings button, no page errors |
| Regression tests | ✅ L1 6, H1 13, H2 23, H3 14, M1 18, M2 24, M3 22, M4 16, M5 17, M6 7. H2/H3/M3 now find settings tabs by `role="tab"` instead of `button`; M1's on-disk fixture timestamps were refreshed |
| Light and dark screenshots | ✅ Menu focus highlight and tab focus ring visible in both themes |

### Out of scope

- The Favorites dropdown and other TopBar controls. They are already native buttons; a full menu pattern for the dropdown can follow separately if needed.
- A roving `tabIndex` across individual cells. The app's model is row selection, not cell navigation.

---

## L4 — Split `App.tsx` into hooks

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [#12](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/12) |
| 📝 Proposal | ✅ | See Proposal below |
| 🔧 Implementation | ✅ | See Implementation below |
| ✅ Ready-to-close check | ✅ | See Ready to close below |
| 🏁 Closed | ✅ | Merged 2026-11-28 (`020c3b6`) |

### Problem

`src/App.tsx` was 879 lines at review and is 1,235 lines after H1–L3. One component holds every concern:

| Concern | Where in `App.tsx` today |
|---------|--------------------------|
| Toasts | `toasts` state and `notify` |
| Config persistence and theme | `config` state, the save effect and the `dark` class effect |
| Local-folder runtime store | `localFolders`, `localStatus`, `handlesRef`, `checkedLocalIdsRef`, `restoreLocalFolder`, the startup restore effect, and hand-written clean-up in three places (remove, import, reset) |
| Mounting flows | Add folder, Choose again, Reconnect, the `<input webkitdirectory>` fallback, `mountEntriesAsLocalFavorite`, `refillLocalFavorite` |
| Favorites | Pin subfolder, remove, toggle, set Default, current-location status |
| Navigation and sort | `activeFolderId`, `currentSubpath` and the three sort fields. "Go to this folder with its startup sort" is written out five times (select, mount, reset, import, and remove-active fallback), so a change to startup sort must be made in every copy |
| Keyboard shortcuts | One 120-line `useEffect` with a 12-item dependency list |

This makes changes risky (the H1, M3 and L3 fixes all had to touch several of these at once) and makes it hard to unit-test anything without rendering the whole app (L5).

### Proposal

A behaviour-preserving refactor. No UI, `config.json` or storage changes.

1. **Pure helpers out of the component**
   - `getInitialFolder` and `getStartupSort` move to `src/services/startup.ts`.
   - `syncNativeAccess(favorites)` moves next to `syncNativeFolders` in `src/services/nativeBridge.ts`, keeping all Tauri calls in `src/services/` as AGENTS.md §3 requires.
2. **New hooks in `src/hooks/`**

   | Hook | Owns |
   |------|------|
   | `useToasts` | `toasts`, `notify` |
   | `useAppConfig` | `config` and `setConfig`, saving to `localStorage`, the `dark` class |
   | `useFolderNavigation` | `activeFolderId`, `currentSubpath`, `sortBy`/`sortOrder`/`foldersFirst`, and one `goToFolder(folder, config)` that replaces the five copies |
   | `useLocalFolders` | The runtime store (entries, status, handles), `restoreLocalFolder`, the startup restore effect, and `register` / `forget(ids)` / `forgetAll` helpers that replace the hand-written clean-up |
   | `useFolderMounting` | Add, Choose again, Reconnect and the fallback `<input>` (`folderInputRef`, `handleFallbackFolderInput`) |
   | `useFavorites` | Pin, remove, toggle, set Default, current-location status |
   | `useKeyboardShortcuts` | The global keydown listener. It takes one options object and keeps the L3 rule that it is suspended while the menu or settings is open |

   Each hook gets what it needs as arguments (`config`, `setConfig`, `notify`, navigation callbacks). None reaches into another hook's state directly.
3. **`App.tsx` keeps** the view state (search, filters, selection, preview, settings, context menu, M3 scope override), the derived lists (`visibleEntries`, counts), and the JSX. Target: under 450 lines.
4. **Docs**
   - AGENTS.md §3 lists `src/hooks/` and its boundary: hooks may call `src/services/`, and components never do.
5. **Verify**
   - Lint and build pass.
   - All browser tests pass unchanged: L1, H1, H2, H3, M1–M6 and L3. They exercise mounting, remount, import/export, favorites, scope override, search, the virtualized grid and every shortcut.
   - Bundle size stays about the same.

### Implementation

`App.tsx` goes from 1,235 to 431 lines. Behaviour, `config.json` and storage are unchanged.

| File | Change |
|------|--------|
| `src/services/startup.ts` (new) | `getInitialFolder`, `getStartupSort` and the `FolderSort` type, moved out of `App.tsx` |
| `src/services/nativeBridge.ts` | `syncNativeAccess(favorites)` moved here from `App.tsx`, so every Tauri call stays in `src/services/` |
| `src/services/fileProvider.ts` | `rebaseEntriesToSubpath(entries, subpath)` re-roots entries under a subfolder. It replaces two hand-written copies: the demo pinned-subfolder view and pinning a local subfolder |
| `src/hooks/useToasts.ts` | `toasts`, `notify` |
| `src/hooks/useAppConfig.ts` | `config` and `setConfig`, the `localStorage` save, the `dark` class |
| `src/hooks/useFolderNavigation.ts` | Active folder, subpath and sort. `goToFolder` / `openFolder(folder, config)` replace the five copies of "open with startup sort" (select, mount, reset, import; remove-active uses `switchFolderKeepingSort`, as before). Also `navigateUp`, `sortByColumn`, `quickSort`, `toggleFoldersFirst` |
| `src/hooks/useLocalFolders.ts` | Entries, status and handles of local favorites; `restoreLocalFolder`; the startup restore effect; `storeEntries`, `forget(ids)`, `forgetAll` replace the clean-up written out in remove, import and reset |
| `src/hooks/useFolderMounting.ts` | Add folder, Choose again, Reconnect, the `<input webkitdirectory>` fallback and `folderInputRef` |
| `src/hooks/useFavorites.ts` | Pin, remove, toggle, set Default, current-location status |
| `src/hooks/useKeyboardShortcuts.ts` | The global keydown listener, taking one options object; still suspended while the menu or settings is open |
| `src/hooks/useFileActions.ts` | Copy path, open and reveal through the desktop shell. Not in the proposal: added to bring `App.tsx` under the 450-line target |
| `src/App.tsx` | Keeps view state (search, filters, selection, preview, settings, context menu, M3 scope override), the derived lists and the JSX |
| `AGENTS.md` §3 | Lists `src/hooks/` and `startup.ts`. The rule is worded as "hooks own state and may call services; components get props and never import hooks". The proposal's "components never call services" was dropped because `FileGrid`, `PreviewPane` and `SettingsModal` already use service helpers (formatting, preview reads, config validation) |

### Ready to close

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ 0 errors |
| `npm run build` | ✅ JS bundle 331.9 kB (98.4 kB gzip), was 330.2 kB (97.7 kB gzip) |
| `App.tsx` size | ✅ 431 lines (target under 450) |
| Regression tests (production build) | ✅ L1 6, H1 13, H2 23, H3 14, M1 18, M2 24, M3 22, M4 16, M5 17, M6 7, L3 37, web-mode check. All unchanged, 0 failures |

### Out of scope

- Splitting `SettingsModal.tsx` or `FileGrid.tsx`.
- State libraries (Redux, Zustand) or context providers. Plain hooks are enough at this size.
- Unit tests for the new hooks. These belong to L5, which this refactor makes possible.

---

## L5 — Unit tests, CI on push and PR, and a safe release order

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#13](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/13) |
| 📝 Proposal | ✅ | See Proposal below |
| 🔧 Implementation | ✅ | See Implementation below |
| ✅ Ready-to-close check | ✅ | See Ready to close below |
| 🏁 Closed | ✅ | Merged 2026-11-28 (`20896a2`) |

### Problem

| Gap | Today |
|-----|-------|
| No JavaScript tests | `package.json` has no `test` script and no test runner. The services (`fileProvider`, `configStorage`, `startup`) are pure functions that every fix since H1 has touched, yet nothing checks them. The browser regression scripts used for H1–L4 live outside the repository. |
| Rust tests never run automatically | `src-tauri/src/roots.rs` and `scan.rs` have 10 unit tests (allowlist, `..` traversal, hidden files, scan limits). Only a person running `cargo test` by hand sees them. |
| No CI on push or pull request | The only workflow, `.github/workflows/release.yml`, runs on `workflow_dispatch`. A pull request can merge with a type error, a broken build or a failing Rust test. |
| Release pushes the version bump first | Job `prepare_version` commits `chore(release): prepare vX` and **pushes it to the branch** before job `build_and_release_windows` has run `npm run lint` or the Tauri build. If the Windows build fails, the branch keeps a bump commit with no tag and no release. Running the workflow again with `patch` bumps a second time, so a version number is skipped. |
| Checks run late | `npm run lint` only runs inside the Windows job, after the push. `npm run build` and `cargo test` never run in the release workflow (the Tauri build compiles but does not test). |

### Proposal

1. **Unit tests with Vitest**
   - Add `vitest` as a dev dependency and `"test": "vitest run"` to `package.json`. Vitest reads `vite.config.ts`, so no second config.
   - `src/services/*.test.ts` covering:
     - `fileProvider`: categories, query match tiers and ranking (M5), recency, scope and rebase to a subpath (M3, L4), sort with folders first, category counts, hidden paths (M4), `convertFileListToEntries` limits and skipped folders (M2), `rollUpFolderDates` (M1).
     - `configStorage`: `validateAndNormalizeConfig` with bad and legacy input, and an export → import round trip that keeps `sourceType` (H3).
     - `startup`: `getInitialFolder` and `getStartupSort` in `per_folder` and `global` modes.
   - `scripts/bump-version.test.mjs` for `computeNextVersion` (patch, minor, major, custom with a `v` prefix, none, bad input). The script exports the function and only runs `main()` when called directly.
   - Hooks stay covered by the browser suite. Testing them in isolation needs jsdom and Testing Library; that can follow once there is a reason.
2. **CI workflow** `.github/workflows/ci.yml`, on push to `main` and on every pull request:
   - `web` job (Ubuntu): `npm ci`, `npm run lint`, `npm test`, `npm run build`.
   - `rust` job (Ubuntu): install the Tauri Linux libraries (WebKitGTK 4.1, librsvg, AppIndicator), then `cargo test` in `src-tauri/` with the Rust cache.
   - Read-only `contents` permission; a newer push to the same branch cancels the older run.
3. **Release order** in `release.yml`:
   - `prepare_version` runs lint, tests and build first, computes the next version and checks the tag, but **does not push**. In `version_bump_only` mode it commits and pushes here, after the checks pass, because there is nothing else to wait for.
   - `build_windows` checks out the same starting commit, applies the same bump locally, runs `cargo test`, builds the installer and uploads it as a workflow artifact.
   - A new `publish` job runs only if the build succeeds: it applies the bump, commits, pushes, and creates the tag and release on that commit from the uploaded artifact.
   - If the build fails, nothing reaches the branch and the same run can be retried without skipping a version. If someone pushes to the branch during the build, the push is rejected and the release stops before a tag exists.
4. **Verify**: `npm test` passes locally; `npm run lint`, `npm run build` and `cargo test` pass; the browser regression suite is unchanged; both workflows parse as valid YAML with the expected jobs and `needs`; `bump-version.mjs` still works from the command line.

### Implementation

| Change | Files |
|--------|-------|
| Vitest 5 dev dependency; `npm test` runs `vitest run` and reuses `vite.config.ts` | `package.json`, `package-lock.json` |
| 30 service tests: extensions, categories and sizes; search tiers, fuzzy fallback and ranking (M5); recency; scope and rebase (M3, L4); folders-first, numeric name, size and date sort; kind, recency and hidden filters; counts equal the grid; folder date roll-up (M1); hidden dot paths (M4); browser picker root strip, `node_modules`/`.git` skip, depth and entry limits (M2); config validation, defaults, legacy `sourceType` inference and export → import round trip (H3); startup folder and sort | `src/services/fileProvider.test.ts`, `configStorage.test.ts`, `startup.test.ts`, `src/test/entries.ts` |
| `computeNextVersion` is exported and `main()` only runs when the file is called as a script; 4 tests cover patch, minor, major, none, custom (with `v` prefix) and bad input | `scripts/bump-version.mjs`, `scripts/bump-version.test.mjs` |
| CI on push to `main` and every PR: `web` job (lint, test, build) and `rust` job (Tauri Linux libraries, `cargo test --locked`). Read-only permissions; a newer push cancels the older run | `.github/workflows/ci.yml` |
| Release reordered into three jobs. `prepare_version` runs lint, tests and build, computes the version and checks the tag and ref, and pushes only in `version_bump_only` mode. `build_windows` applies the same bump locally on the starting commit, checks the version matches, runs `cargo test`, builds and uploads the installer. `publish` runs only after a successful build: it re-applies the bump, refuses if the tag appeared meanwhile, pushes fast-forward only, then creates the tag and release from the uploaded installer | `.github/workflows/release.yml` |
| Commands, test locations and checklist updated | `AGENTS.md` |

### Ready to close

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ 0 errors |
| `npm test` | ✅ 4 files, 34 tests. A deliberately broken `resolveSourceType` fails 3 of them, so the tests catch real regressions |
| `npm run build` | ✅ JS bundle unchanged at 331.9 kB; no test code in `dist/` |
| `cargo test` | ✅ 10/10, also with no `dist/` folder (as in the CI `rust` job) |
| Workflows | ✅ Both parse; `release.yml` jobs are `prepare_version` → `build_windows` → `publish` with the expected `needs` and `if` |
| Release `publish` step, run locally against a scratch git remote with a stub `gh` | ✅ Bump commit pushed, then release created on that commit with both assets and correct notes. ✅ Branch moved during build → push rejected, no release. ✅ Tag created during build → stops before pushing |
| `bump-version.mjs` from the command line | ✅ `--type minor` updates all four files; a bad `--custom` exits 1 |
| Browser regression suite (production build) | ✅ L1 6, H1 13, H2 23, H3 14, M1 18, M2 24, M3 22, M4 16, M5 17, M6 7, L3 37, web-mode check. All unchanged, 0 failures |
| Not verified here | 🟡 The workflows have not run on GitHub yet. CI runs on this PR; the release workflow only runs when started by hand |

### Out of scope

- Hook and component tests with jsdom and Testing Library.
- Moving the browser regression scripts into the repository (they need a running preview server and Playwright).
- Code coverage thresholds.
- `package-lock.json` in the version bump (L6).

---

## L6 — Keep `package-lock.json` in step with the version bump

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#14](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/14) |
| 📝 Proposal | ✅ | Below |
| 🔧 Implementation | ✅ | `updatePackageLockVersion`, 4 tests, `release.yml` stages the lockfile |
| ✅ Ready-to-close check | ✅ | All checks pass; see below |
| 🏁 Closed | ✅ | Merged 2026-11-28 (`855496a`) |

### Problem

`scripts/bump-version.mjs` updates the version in `package.json`, `src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml` and `src-tauri/Cargo.lock`, but not in `package-lock.json`. The lockfile stores the project's own version twice: the top-level `version` and `packages[""].version`.

- After a bump, the lockfile still names the old version. `npm ci` doesn't fail on this, but the next `npm install` rewrites both fields, so an unrelated change picks up a stray lockfile diff.
- This already happened once: the 2.0.1 bump left the lockfile at the old version, and `e918ec6` fixed it by hand.
- The release workflow (`.github/workflows/release.yml`) only stages `package.json`, `tauri.conf.json`, `Cargo.toml` and `Cargo.lock`, so even a fixed script's lockfile change would be left out of the bump commit in both `prepare_version` and `publish`.

### Proposal

1. Add an exported `updatePackageLockVersion(filePath, nextVersion)` to `scripts/bump-version.mjs`. It sets the top-level `version` and `packages[""].version`, leaves every dependency entry alone, and writes the file back as 2-space JSON with a trailing newline, the same format npm uses. It returns `false` and doesn't write anything when the file is missing or already current.
2. Call it from `main()` and include it in the `changed` result.
3. Stage `package-lock.json` in both bump commits in `release.yml` (`prepare_version` for version-only runs, `publish` for full releases).
4. Unit tests in `scripts/bump-version.test.mjs`, using a temporary lockfile.

### Implementation

| Change | File |
|--------|------|
| `updatePackageLockVersion`, called from `main()`; header comment lists the lockfile | `scripts/bump-version.mjs` |
| 4 tests: both fields updated with the format kept, dependency versions untouched, one stale field fixed, no write when current or missing | `scripts/bump-version.test.mjs` |
| `git add package.json package-lock.json …` in `prepare_version` and `publish` | `.github/workflows/release.yml` |

### Ready to close

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ 0 errors |
| `npm test` | ✅ 4 files, 38 tests (34 before, plus 4 new) |
| `npm run build` | ✅ JS bundle unchanged at 331.9 kB |
| `cargo test` | ✅ 10/10 |
| Round trip | ✅ Re-serialising the current `package-lock.json` gives the exact same bytes, so a bump changes only the two version lines |
| `bump-version.mjs` in a scratch copy of the repo | ✅ `--type minor` updates all five files, with a 2-line lockfile diff. `--type none` afterwards reports `changed: false` |
| npm agrees with the result | ✅ After a bump, `npm ci` succeeds and `npm install --package-lock-only` leaves the lockfile unchanged |
| Browser regression suite (production build) | ✅ L1 6, H1 13, H2 23, H3 14, M1 18, M2 24, M3 22, M4 16, M5 17, M6 7, L3 37, web-mode check. All unchanged, 0 failures |
| Not verified here | 🟡 The release workflow only runs when started by hand, so the new `git add` line hasn't run on GitHub yet |

### Out of scope

- Workspaces or nested `package-lock.json` files; this repo has neither.

---

## L7 — Preview pane and settings bars use the documented dark token

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#15](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/15) |
| 📝 Proposal | ✅ | Below |
| 🔧 Implementation | ✅ | 6 class changes in 2 files |
| ✅ Ready-to-close check | ✅ | All checks pass; see below |
| 🏁 Closed | ✅ | Merged 2026-11-28 (`fb60ea8`) |

### Problem

AGENTS.md §4 pairs each light surface with a dark one. The subtle toolbar surface is `#F9F9F9` in light mode and `#2C2C2C` in dark mode. These surfaces use the right light colour but `#222222` in dark mode, which isn't a token:

| Surface | File | Light | Dark now |
|---------|------|-------|----------|
| Preview pane background | `src/components/PreviewPane.tsx:133` | `#F9F9F9` | `#222222` |
| Settings header bar | `src/components/SettingsModal.tsx:184` | `#F9F9F9` | `#222222` |
| Settings section tabs bar | `src/components/SettingsModal.tsx:205` | `#F9F9F9` | `#222222` |
| Settings footer bar | `src/components/SettingsModal.tsx:494` | `#F9F9F9` | `#222222` |
| Settings per-folder sort rows | `src/components/SettingsModal.tsx:379` | `#FAFAFA` | `#222222` |

In dark mode the preview pane ends up darker than the main canvas (`#272727`) and almost as dark as the sidebar (`#202020`), so it reads as a separate, sunken panel rather than the light-mode "slightly raised toolbar" surface. The folder summary card inside it (`bg-white dark:bg-[#2A2A2A]`) is also off-token: in light mode it uses the canvas colour, whose dark pair is `#272727`.

### Proposal

1. Change the five `#222222` dark backgrounds above to `#2C2C2C`, the documented dark pair of `#F9F9F9`.
2. Change the preview's summary card from `dark:bg-[#2A2A2A]` to `dark:bg-[#272727]`, the canvas token that pairs with its light `bg-white`. Without this the card would sit almost invisibly on the new `#2C2C2C` pane.
3. Leave light mode untouched; only `dark:` classes change.

### Implementation

| Change | File |
|--------|------|
| Pane background `dark:bg-[#222222]` → `dark:bg-[#2C2C2C]`; summary card `dark:bg-[#2A2A2A]` → `dark:bg-[#272727]` | `src/components/PreviewPane.tsx` |
| Header, tabs bar, footer and per-folder rows `dark:bg-[#222222]` → `dark:bg-[#2C2C2C]` | `src/components/SettingsModal.tsx` |

No `#222222` is left in `src/`.

### Ready to close

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ 0 errors |
| `npm test` | ✅ 38 tests |
| `npm run build` | ✅ JS bundle unchanged at 331.9 kB |
| Screenshots, dark | ✅ Preview pane now sits just above the canvas, matching light mode, where it is slightly off-white against the white canvas. Summary card and buttons stay visible with their borders. Settings header, tabs and footer read as one surface with the body |
| Screenshots, light | ✅ Unchanged (pane computed background is still `rgb(249, 249, 249)`) |
| Dark text contrast on `#2C2C2C` | ✅ `#F3F3F3` 12.6:1, `#A6A6A6` 5.7:1, `#60CDFF` 7.8:1, all above WCAG AA 4.5:1 |
| Browser regression suite (production build) | ✅ L1 6, H1 13, H2 23, H3 14, M1 18, M2 24, M3 22, M4 16, M5 17, M6 7, L3 37, web-mode check. All unchanged, 0 failures |
| `cargo test` | ➖ Not run; no Rust changes |

### Out of scope

- The sort toolbar (`SortToolbar.tsx`) is `#F9F9F9` in light mode but `#272727` (the canvas colour) in dark mode, rather than the documented `#2C2C2C`. Changing it alters the main view's look, so it was left for a separate decision; now L8.
- Other one-off dark shades (input `#2F2F2F`, image box `#1C1C1C`/`#1E1E1E`, tinted media cards) that have no light-mode token mismatch.

---

## L8 — Sort toolbar uses the documented toolbar token

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#16](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/16) |
| 📝 Proposal | ✅ | Below |
| 🔧 Implementation | ✅ | 2 class changes in `SortToolbar.tsx` |
| ✅ Ready-to-close check | ✅ | All checks pass; see below |
| 🏁 Closed | ✅ | Merged in `a8500fb` |

### Problem

Found during L7. AGENTS.md §4 documents the subtle toolbar as `#F9F9F9` (light) and `#2C2C2C` (dark). The sort toolbar (`src/components/SortToolbar.tsx:42`) uses `bg-[#F9F9F9] dark:bg-[#272727]`. In dark mode it is the same colour as the file list, so the toolbar doesn't read as a separate strip the way it does in light mode.

While checking contrast for the change, the "· Saved per folder" / "· Global startup sort" hint (`SortToolbar.tsx:79`) turned out to be below the WCAG AA 4.5:1 minimum for small text:

| Mode | Text | Background | Contrast |
|------|------|------------|----------|
| Light (now) | `#767676` | `#F9F9F9` | 4.31:1 🔴 |
| Dark (now) | `#8E8E8E` | `#272727` | 4.56:1 (only just passes) |
| Dark on `#2C2C2C` | `#8E8E8E` | `#2C2C2C` | 4.26:1 🔴 |

### Proposal

1. Change the toolbar background to `dark:bg-[#2C2C2C]`.
2. Change the hint from `text-[#767676] dark:text-[#8E8E8E]` to `text-[#5C5C5C] dark:text-[#A6A6A6]`, the secondary text colours already used across the app (for example "Sort:" and the item count).

### Implementation

| Change | File |
|--------|------|
| Toolbar `dark:bg-[#272727]` → `dark:bg-[#2C2C2C]` (line 42) | `src/components/SortToolbar.tsx` |
| Hint `#767676` / `#8E8E8E` → `#5C5C5C` / `#A6A6A6` (line 79) | `src/components/SortToolbar.tsx` |

### Ready to close

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ 0 errors |
| `npm test` | ✅ 38 tests |
| `npm run build` | ✅ JS bundle unchanged at 331.9 kB |
| Screenshots, dark | ✅ The toolbar now reads as a strip above the file list, as in light mode. The segmented control stays recessed (`#1F1F1F`), and the scope button keeps its `#404040` outline |
| Screenshots, light | ✅ Background unchanged; the hint is a little darker |
| Hint contrast | ✅ Light 6.35:1, dark 5.74:1 (was 4.31:1 / 4.56:1) |
| Browser regression suite (production build) | ✅ L1 6, H1 13, H2 23, H3 14, M1 18, M2 24, M3 22, M4 16, M5 17, M6 7, L3 37, web-mode check. All unchanged, 0 failures |
| `cargo test` | ➖ Not run; no Rust changes |

### Out of scope

- `#767676` is also used in `TopBar.tsx`, `Sidebar.tsx` and `FileGrid.tsx`. On white it passes (4.54:1); whether any of those sit on `#F3F3F3`/`#F9F9F9` wasn't checked here.

---

## L9 — Secondary greys meet AA contrast

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#17](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/17) |
| 📝 Proposal | ✅ | Below |
| 🔧 Implementation | ✅ | 5 class changes in 4 files |
| ✅ Ready-to-close check | ✅ | All checks pass; see below |
| 🏁 Closed | ✅ | Merged in `ba42bde` |

### Problem

Found during L8. The app uses `#767676` (light) / `#8E8E8E` (dark) for some small secondary text. Those greys only just pass WCAG AA (4.5:1) on white and on `#272727`, and fail on the slightly tinted backgrounds they actually sit on:

| Where | Text | Background | Contrast |
|-------|------|------------|----------|
| Search placeholder (`TopBar.tsx:277`) | dark `#8E8E8E` | `#2C2C2C` | 4.26:1 🔴 |
| `Ctrl+K` hint (`TopBar.tsx:289`) | dark `#8E8E8E` | `#2C2C2C` | 4.26:1 🔴 |
| "(Backspace)" hint (`FileGrid.tsx:206`) | light `#767676` | `#FAFAFA` | 4.35:1 🔴 |
| Category counts (`Sidebar.tsx:236`) | dark `#8E8E8E` | active `#2F2F2F` / hover `#2A2A2A` | 4.09:1 / 4.38:1 🔴 |
| Favorite paths in Settings (`SettingsModal.tsx:390`) | dark `#8E8E8E` | `#2C2C2C` | 4.26:1 🔴 |

The other half of each pair passes (for example the light placeholder is 4.54:1 on white), but only just.

Checked and fine as they are (non-text, which needs 3:1):

- The toggle-switch border (`Sidebar.tsx:85`): 3.78:1 to 4.97:1 on the sidebar and its hover colour.
- The breadcrumb chevron icon (`TopBar.tsx:203`): dark `#8E8E8E` on `#202020`, 4.97:1.
- The decorative empty-state icons in `FileGrid.tsx` are not covered by this check.

### Proposal

Use the app's existing secondary text colours, `#5C5C5C` (light) / `#A6A6A6` (dark), for all five text spots above, as L8 did for the sort toolbar hint. They reach 6.41:1 or more in light mode and 5.50:1 or more in dark mode on every background listed. The toggle border and icons stay as they are.

### Implementation

| Change | File |
|--------|------|
| Search placeholder `#767676` / `#8E8E8E` → `#5C5C5C` / `#A6A6A6` (line 277) | `src/components/TopBar.tsx` |
| `Ctrl+K` hint `#767676` / `#8E8E8E` → `#5C5C5C` / `#A6A6A6` (line 289) | `src/components/TopBar.tsx` |
| "(Backspace)" hint `#767676` / `#8E8E8E` → `#5C5C5C` / `#A6A6A6` (line 206) | `src/components/FileGrid.tsx` |
| Category counts dark `#8E8E8E` → `#A6A6A6` (line 236) | `src/components/Sidebar.tsx` |
| Favorite paths dark `#8E8E8E` → `#A6A6A6` (line 390) | `src/components/SettingsModal.tsx` |

After this change `#767676` is used only for the toggle-switch border, which needs 3:1 and passes.

### Ready to close

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ 0 errors |
| `npm test` | ✅ 38 tests |
| `npm run build` | ✅ JS bundle unchanged at 331.9 kB |
| Contrast after the change | ✅ Light 6.41:1 or more, dark 5.50:1 or more, on every background in the table above |
| Screenshots, dark and light | ✅ The placeholder still reads lighter than typed text; counts and paths stay secondary to their labels |
| Browser regression suite (production build) | ✅ L1 6, H1 13, H2 23, H3 14, M1 18, M2 24, M3 22, M4 16, M5 17, M6 7, L3 37, web-mode check. All unchanged, 0 failures |
| `cargo test` | ➖ Not run; no Rust changes |

### Out of scope

- The decorative empty-state icons in `FileGrid.tsx` (`#8E8E8E` / `#6E6E6E`) were not checked; they carry no information that the text beside them doesn't.

---

## L10 — Dark empty-state icons reach 3:1

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#19](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/19) |
| 📝 Proposal | ✅ | Below (option B) |
| 🔧 Implementation | ✅ | 4 class changes in `FileGrid.tsx` |
| ✅ Ready-to-close check | ✅ | All checks pass; see below |
| 🏁 Closed | ✅ | Merged in `a8a7161` |

### Problem

Found after L9. The large icons on the file list's empty and status screens (`src/components/FileGrid.tsx`) are `#8E8E8E` in light mode and `#6E6E6E` in dark mode, on the canvas `#FFFFFF` / `#272727`:

| Icon | Shown when | Light | Dark |
|------|-----------|-------|------|
| `Loader2` (line 218) | "Checking folder access…" | 3.28:1 | 2.93:1 🟡 |
| `FolderSync` (line 231) | Reconnect / choose folder again | 3.28:1 | 2.93:1 🟡 |
| `SearchX` (line 275) | "No matching files found" | 3.28:1 | 2.93:1 🟡 |
| `FolderOpen` (line 293) | "This folder is empty" | 3.28:1 | 2.93:1 🟡 |

These are not a WCAG failure: each icon repeats the heading under it, and `lucide-react` renders them with `aria-hidden="true"`, so the 3:1 non-text rule doesn't apply. In dark mode they still look fainter than the light-mode version, and fainter than the rest of the UI after L9.

### Proposal

Option B: change the dark icon colour from `#6E6E6E` to `#8E8E8E` (4.56:1 on `#272727`), the same weight as light mode. It stays lighter than the `#A6A6A6` description text, so the icon still sits behind the heading. Light mode is unchanged. (Option A, leaving the icons as they are, was declined.)

### Implementation

| Change | File |
|--------|------|
| `dark:text-[#6E6E6E]` → `dark:text-[#8E8E8E]` on the `Loader2`, `FolderSync`, `SearchX` and `FolderOpen` empty-state icons (lines 218, 231, 275, 293) | `src/components/FileGrid.tsx` |

`#6E6E6E` is no longer used anywhere in `src/`.

### Ready to close

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ 0 errors |
| `npm test` | ✅ 38 tests |
| `npm run build` | ✅ JS bundle unchanged at 331.9 kB |
| Rendered colour (production build, "No matching files found" screen) | ✅ Dark: icon `rgb(142,142,142)` on `rgb(39,39,39)`, 4.56:1. Light: unchanged at 3.28:1 |
| Screenshot, dark | ✅ The icon now reads at the same weight as in light mode and stays lighter than the description text |
| Browser regression suite (production build) | ✅ L1 6, H1 13, H2 23, H3 14, M1 18, M2 24, M3 22, M4 16, M5 17, M6 7, L3 37, web-mode check. All unchanged, 0 failures |
| `cargo test` | ➖ Not run; no Rust changes |

---

## F1 — Choose a project folder on first launch

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#20](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/20) |
| 📝 Proposal | ✅ | Below (first-run picker, desktop and web; agreed 2026-11-28) |
| 🔧 Implementation | ✅ | New `WelcomeScreen.tsx`; `onboarded` config key; see below |
| ✅ Ready-to-close check | ✅ | All checks pass; see below |
| 🏁 Closed | ✅ | Merged in `89d25b4` |

### Problem

User request: "have the project folder be set. Currently it's in demo mode". A fresh install loads `DEFAULT_APP_CONFIG` (`src/data/demoWorkspace.ts`): three demo favorites with `fav_projects` as the Default. Using a real folder takes three manual steps (Add folder, pin, Set as Default) and nothing prompts for them, so a new user lands in demo data every time until they find those controls.

Persisting a real Default already works (H1, H2): the desktop shell rescans saved roots and Chromium browsers reconnect stored handles. Only the first-run step is missing.

### Proposal

1. **Welcome screen** on first launch (no saved config) or after Reset: **Choose project folder** and **Try the demo**.
2. **Choose project folder** opens the picker (desktop dialog, File System Access API, or `<input webkitdirectory>` fallback). The folder becomes a local favorite and the Default Folder; demo favorites are not added.
3. **Try the demo** loads today's demo workspace and marks setup done.
4. Saved configs from earlier versions count as set up, so existing users never see the welcome screen.
5. Settings → **Reset Demo** becomes **Reset workspace** and returns to the welcome screen.
6. `config.json` gets an optional `onboarded` boolean; files without it still import (treated as set up).

### Implementation

| Change | File |
|--------|------|
| `onboarded: boolean` added to `AppConfig` | `src/types/foldary.ts` |
| `DEFAULT_APP_CONFIG.onboarded = false`, so a fresh install or a Reset shows the welcome screen | `src/data/demoWorkspace.ts` |
| Import/load: missing or invalid `onboarded` → `true` (earlier configs count as set up); export writes the key | `src/services/configStorage.ts` |
| Mounting while not onboarded: the folder replaces the demo favorites, becomes the Default and sets `onboarded`; toast "Project folder set to …". Later mounts append as before | `src/hooks/useFolderMounting.ts` |
| New welcome dialog: **Choose project folder** (focused) / **Try the demo**, Tab kept inside, light + dark tokens | `src/components/WelcomeScreen.tsx` |
| Renders the welcome screen while `!config.onboarded`; global shortcuts off meanwhile; Reset closes Settings | `src/App.tsx` |
| "Reset Demo" → "Reset workspace" | `src/components/SettingsModal.tsx` |
| 3 new unit tests (fresh default, legacy config, explicit value + export); fixtures get `onboarded` | `src/services/configStorage.test.ts`, `src/services/startup.test.ts` |
| Component list | `AGENTS.md` |

### Ready to close

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ 0 errors |
| `npm test` | ✅ 41 tests (38 → 41) |
| `npm run build` | ✅ JS bundle 331.9 → 336.0 kB |
| F1 browser test (production build) | ✅ 22/22: welcome on fresh install, focus + Tab trap, Ctrl+K blocked, Try the demo remembered, Reset brings it back, fallback picker and File System Access picker each set the project folder as only favorite + Default, later Add folder appends, reload restores, cancel keeps the screen, legacy config skips it |
| Contrast | ✅ White on `#0067C0` 5.67:1, `#1A1A1A` on `#60CDFF` 9.68:1, body `#5C5C5C`/`#FFFFFF` 6.69:1, `#A6A6A6`/`#272727` 6.14:1 |
| Browser regression suite | ✅ L1 6, H1 13, H2 23, H3 14, M1 18, M2 24, M3 22, M4 16, M5 17, M6 7, L3 37, web-mode check; all unchanged. The suite answers the welcome screen with "Try the demo" first, and H3 uses the new "Reset workspace" label |
| `cargo test` | ➖ Not run; no Rust changes |
| Desktop (Tauri) native dialog | ➖ Not testable in the cloud container; uses the same `addLocalFolder` path as the existing Add folder button |

### Out of scope

- Removing demo data from the bundle.
- F2 (rename), tracked separately.

---

## F2 — Rename from inside the app

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#21](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/21) |
| 📝 Proposal | ✅ | Below (option C: pinned-folder names and items on disk; agreed 2026-11-28) |
| 🔧 Implementation | ✅ | Below |
| ✅ Ready-to-close check | ✅ | Below |
| 🏁 Closed | ✅ | Merged 2026-11-28 as [EoUReDIt/Folder-Scan-Viewer#21](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/21) |

### Problem

User request: "give the rename option within the app". Nothing in the app can be renamed today: pinned favorites keep the folder's name, and the context menu has no Rename action for files or folders.

### Proposal

The user chose **both**: rename a pinned folder's display name, and rename real files and folders on disk.

**1. Pinned folder names (all sources, demo included)**

- Each row in **Pinned Folders** gets a **Rename** (pencil) button next to Unpin, shown on hover and on keyboard focus.
- Only `favorite.name` changes; the folder on disk, its path and its saved sort stay the same. The new name is saved in `config.json` (existing `name` key, so export/import stay compatible).
- Rules: 1–80 characters after trimming.

**2. Files and folders on disk (local folders only)**

- Context menu → **Rename** (hint `F2`), and **F2** on the selected row.
- Opens a small **Rename** dialog. The name is pre-filled with the stem selected (`report` in `report.pdf`). It shows a live error, and **Rename** stays disabled while the name is invalid or unchanged. Enter confirms and Esc cancels; focus is trapped and returns to the grid afterwards.
- Name rules (same in TypeScript and Rust):
  - not empty, `.` or `..`
  - no `/ \ : * ? " < > |` or control characters
  - doesn't end in a space or a dot
  - not a Windows reserved name (`CON`, `NUL`, `COM1`…)
  - at most 255 characters
  - no other item in the same folder has that name (letter case ignored, but changing only the case is allowed)
- Where it works:

  | Where | How |
  |-------|-----|
  | Desktop app | New Rust command `rename_path`: the parent must be inside a folder the user picked (the existing allowlist), the target must not exist, then `std::fs::rename`. A folder the user picked itself can't be renamed this way (that would break its access); the dialog points to renaming the pinned name instead |
  | Chrome / Edge, folder opened with the folder picker | Asks for write access once (browser prompt), then `FileSystemHandle.move(newName)`. Without `move()`, files are copied to the new name and the old one is removed. Folders without `move()` show "this browser can't rename folders" |
  | Folder opened with the fallback picker, or the demo | No Rename item (read-only copy); **F2** shows a toast explaining why |

- After a rename:
  - The folder is rescanned and the renamed row stays selected.
  - Pinned favorites inside a renamed folder get their path updated, and so does the Default.
  - If you're inside a renamed folder, the breadcrumb follows it.

**Out of scope**: undo; renaming several items at once (F4 covers selecting several); renaming from the preview pane.

### Implementation

| Change | File |
|--------|------|
| `rename_path` command: checks the name, resolves the parent through the allowlist, refuses a picked folder itself and an existing target (a case-only change is allowed), then `fs::rename`. 5 tests | `src-tauri/src/rename.rs`, `src-tauri/src/lib.rs`, `src-tauri/src/roots.rs` (`holds_root`) |
| `renameNativePath` bridge | `src/services/nativeBridge.ts` |
| Name rules, path rebasing, favorites rebasing, browser rename (`move()`, else copy + remove for files). 13 tests | `src/services/rename.ts`, `src/services/rename.test.ts` |
| Handle types gain `move`, `createWritable`, `removeEntry`; permission check can ask for `readwrite` | `src/services/fileProvider.ts` |
| `useRename`: why renaming is blocked, sibling names, pinned-name rename, disk rename (write permission, favorites + Default + breadcrumb follow, rescan of affected favorites) | `src/hooks/useRename.ts` |
| Rename dialog: stem pre-selected, live error, Enter/Esc, Tab trap, focus back to the opener, error shown inline when the rename fails | `src/components/RenameDialog.tsx` |
| Context menu **Rename** (`F2` hint), shown only where renaming works | `src/components/ContextMenu.tsx` |
| Pencil button on each pinned folder; the Default label hides while the buttons show | `src/components/Sidebar.tsx` |
| `F2` shortcut; shortcuts list | `src/hooks/useKeyboardShortcuts.ts`, `src/components/SettingsModal.tsx` |
| Wiring, select the renamed row once it appears | `src/App.tsx` |
| Service, hook and component lists | `AGENTS.md` |

Found while testing: current Chromium has `move()` on files only, not on folders. So in Chrome and Edge, renaming a **folder** shows "This browser can't rename folders. Use the Foldary desktop app", and the dialog stays open. Files rename fine.

### Ready-to-close check

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ 0 errors |
| `npm test` | ✅ 54 tests (41 → 54) |
| `npm run build` | ✅ JS bundle 336.0 → 347.9 kB |
| `cargo test` | ✅ 15 tests (10 → 15) |
| F2 browser test (production build, a real browser folder stood in by OPFS) | ✅ 49/49, run twice: with `move()` and with the copy fallback. F2 opens the dialog with the stem selected; bad characters and duplicates are refused; Esc cancels and focus returns; the file is renamed on disk with its content kept; the grid shows the new name with the row selected; the folder rename is refused with a message; the pinned name is saved trimmed while the folder on disk keeps its name; the demo has no Rename item and F2 shows a toast |
| Contrast | ✅ Error `#C42B1C`/`#FFFFFF` 5.66:1, `#FF99A4`/`#272727` 7.36:1; disabled button `#5C5C5C`/`#E5E5E5` 5.31:1, `#A6A6A6`/`#383838` 4.82:1 |
| Browser regression suite | ✅ L1 6, H1 13, H2 23, H3 14, M1 18, M2 24, M3 22, M4 16, M5 17, M6 7, L3 37, F1 22, web-mode check; all unchanged |
| Desktop (Tauri) rename | 🟡 Rust command covered by `cargo test`; the app window itself can't run in the cloud container |

---

## F3 — Manual refresh button

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ✅ | [EoUReDIt/Folder-Scan-Viewer#22](https://github.com/EoUReDIt/Folder-Scan-Viewer/pull/22) |
| 📝 Proposal | ✅ | Below; agreed 2026-11-28 |
| 🔧 Implementation | ✅ | Below |
| ✅ Ready-to-close check | ✅ | Below; waiting for merge approval |
| 🏁 Closed | ⏳ | |

### Problem

User request: "a manual refresh button". A local folder is scanned once, when it is mounted or reconnected. Files added, removed or changed on disk afterwards don't appear until the folder is reconnected or the app restarts, and there is no button to rescan it.

### Proposal

**Button and shortcut**

- A **Refresh** button (circular-arrow icon) in the top bar, left of the Quick Preview button. Tooltip `Refresh (F5)`.
- **F5** does the same. It is ignored while typing in a field or while a dialog is open. In the browser it replaces the page reload; that loses nothing, because the app restores its state on reload anyway.
- While the scan runs, the icon spins, the button is disabled and has `aria-busy`. A second press does nothing until the scan finishes.
- The demo has no button. Demo files never change, and a button that does nothing would be a dead button.

**What it rescans**

- The open pinned folder, from disk, with the same scanner as startup:
  - desktop: the `scan_folder` command
  - Chrome / Edge: the stored folder handle
- Any other pinned folder that overlaps it, so they don't disagree: a pinned folder inside the open one, or the folder the open one sits inside.
- A folder opened with the fallback picker is a read-only copy with no handle, so it can't be rescanned. There, **Refresh** opens the folder picker for the same folder (the existing **Choose again**) and the tooltip says so.

**What stays the same after a refresh**

- The current subfolder, search, filters, sort and scope.
- The selected row, if the item still exists. If it was removed, nothing is selected and the preview closes.
- If the open subfolder itself was removed, Foldary goes to the nearest folder above it that still exists, and a toast says so.
- The grid doesn't flash empty: the old list stays until the new one arrives.

**Feedback**

- Success: toast `Refreshed "Projects"`. When something changed, it adds the change, e.g. `· 3 added, 1 removed`.
- Folder moved or deleted, or access lost: the existing **Reconnect** / **Choose again** screen, as at startup. In the browser, the click can ask for access again directly.

**Out of scope**: watching the disk for changes automatically; refreshing on a timer; refreshing every pinned folder at once.

### Implementation

| Change | File |
|--------|------|
| What changed between two scans, the toast text, overlapping pinned folders, nearest existing subfolder. 7 tests | `src/services/refresh.ts`, `src/services/refresh.test.ts` |
| `restoreLocalFolder` returns the new entries (or `null`) instead of `true`/`false` | `src/hooks/useLocalFolders.ts` |
| `useRefresh`: rescans the open folder and the pinned folders that overlap it, one scan at a time; opens the picker for a read-only copy; moves up when the open subfolder is gone; toasts | `src/hooks/useRefresh.ts` |
| **Refresh** button left of Quick Preview: spins and is disabled with `aria-busy` while scanning; hidden for the demo | `src/components/TopBar.tsx` |
| `F5` shortcut (not while typing or while a dialog is open); shortcuts list | `src/hooks/useKeyboardShortcuts.ts`, `src/components/SettingsModal.tsx` |
| Wiring; keeps the selected row by its path, because row ids change on every scan | `src/App.tsx` |
| Service, hook and component lists | `AGENTS.md` |

One change from the proposal: when the selected item was removed, the first row is selected (the app's existing rule whenever the selected row disappears) rather than nothing.

### Ready-to-close check

| Check | Result |
|-------|--------|
| `npm run lint` | ✅ 0 errors |
| `npm test` | ✅ 61 tests (54 → 61) |
| `npm run build` | ✅ JS bundle 347.9 → 351.2 kB |
| `cargo test` | ➖ No Rust changes |
| F3 browser test (production build, a real browser folder stood in by OPFS) | ✅ 26/26, in light and dark. A file added, removed and changed on disk shows after **Refresh** with the toast `Refreshed "ProjectX" · 1 added, 1 removed, 1 changed`; the selected row and its preview stay; `F5` refreshes without reloading the page and keeps the search; `F5` inside the search box does nothing; a removed selected file falls back to the first row; deleting the open subfolder moves up to its parent with a toast; the demo has no button and `F5` does nothing there; for a read-only copy the tooltip says to choose the folder again and **Refresh** opens the folder picker |
| Browser regression suite | ✅ L1 6, H1 13, H2 23, M2 24, M3 22, M4 16, M5 17, M6 7, L3 37, F1 22, F2 49; all unchanged. 🟡 H3 stops early and M1 fails 1 check (a fixture date that has aged), identically on `main`, so the test scripts are stale; F3 doesn't touch either |
| Desktop (Tauri) refresh | 🟡 Uses the existing `scan_folder` command; the app window itself can't run in the cloud container |

---

## F4 — Select several items, cut and paste

| Stage | Status | Notes |
|-------|--------|-------|
| 📋 Document | ✅ | This section |
| 🔀 PR | ⏳ | Starts after F3 merges |
| 📝 Proposal | ⏳ | |
| 🔧 Implementation | ⏳ | |
| ✅ Ready-to-close check | ⏳ | |
| 🏁 Closed | ⏳ | |

### Problem

User request: "select batches as well as cut and paste". The file list holds a single `selectedId`, so there is no Ctrl/Shift-click, Ctrl+A or batch action. There is also no Cut / Paste to move files between folders; the app never writes to disk today.

