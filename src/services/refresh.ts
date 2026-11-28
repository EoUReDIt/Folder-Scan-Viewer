/**
 * Manual refresh (F3): what changed between two scans of a folder, which pinned folders
 * overlap the open one, and where to stay when the open subfolder disappeared.
 */
import { FavoriteFolder, FileEntry } from '../types/foldary';
import { rebasePath } from './rename';

export interface ScanDiff {
  added: number;
  removed: number;
  changed: number;
}

/** Compares two scans of the same folder by item path. A file counts as changed when its size or date moved. */
export function diffEntries(before: FileEntry[], after: FileEntry[]): ScanDiff {
  const old = new Map(before.map((e) => [e.entryPath, e]));
  let added = 0;
  let changed = 0;
  for (const e of after) {
    const prev = old.get(e.entryPath);
    if (!prev) added++;
    else {
      old.delete(e.entryPath);
      if (!e.isFolder && (prev.size !== e.size || prev.dateModified !== e.dateModified)) changed++;
    }
  }
  return { added, removed: old.size, changed };
}

/** Toast text after a refresh, e.g. `Refreshed "Projects" · 3 added, 1 removed`. */
export function refreshSummary(folderName: string, diff: ScanDiff): string {
  const parts = [
    diff.added && `${diff.added} added`,
    diff.removed && `${diff.removed} removed`,
    diff.changed && `${diff.changed} changed`,
  ].filter(Boolean);
  return `Refreshed "${folderName}"${parts.length ? ` · ${parts.join(', ')}` : ' · no changes'}`;
}

const pathsOf = (fav: FavoriteFolder) =>
  [fav.path, fav.nativePath].filter((p): p is string => Boolean(p));

/**
 * Other local pinned folders whose listing overlaps `active`: the same folder, one inside it,
 * or one it sits inside (letter case ignored, `/` or `\` separators).
 */
export function overlappingFavorites(favorites: FavoriteFolder[], active: FavoriteFolder): FavoriteFolder[] {
  const mine = pathsOf(active);
  return favorites.filter(
    (fav) =>
      fav.id !== active.id &&
      fav.sourceType === 'local' &&
      pathsOf(fav).some((p) => mine.some((m) => rebasePath(p, m, '') !== null || rebasePath(m, p, '') !== null))
  );
}

/**
 * The open subfolder if it still exists in `entries`, otherwise the nearest folder above it
 * that does ('' is the pinned folder itself).
 */
export function nearestExistingSubpath(subpath: string, entries: FileEntry[]): string {
  const folders = new Set(entries.filter((e) => e.isFolder).map((e) => e.entryPath));
  const parts = subpath.split('/').filter(Boolean);
  while (parts.length && !folders.has(parts.join('/'))) parts.pop();
  return parts.join('/');
}
