import { useCallback, useRef, useState } from 'react';
import { FavoriteFolder, FileEntry, LocalFolderStatus } from '../types/foldary';
import { diffEntries, nearestExistingSubpath, overlappingFavorites, refreshSummary } from '../services/refresh';
import { FolderNavigation } from './useFolderNavigation';
import { LocalFolders, NATIVE_SHELL } from './useLocalFolders';
import { Notify } from './useToasts';

interface RefreshOptions {
  favorites: FavoriteFolder[];
  navigation: FolderNavigation;
  /** Entries of the open favorite before the refresh, to report what changed. */
  activeRootEntries: FileEntry[];
  activeLocalStatus: LocalFolderStatus;
  local: LocalFolders;
  /** Opens the folder picker for a favorite (the only way to refresh a read-only copy). */
  chooseLocalFolderAgain: (id: string) => void | Promise<void>;
  notify: Notify;
}

/** Manual refresh (F3): rescans the open local folder, and pinned folders that overlap it. */
export function useRefresh({
  favorites,
  navigation,
  activeRootEntries,
  activeLocalStatus,
  local,
  chooseLocalFolderAgain,
  notify,
}: RefreshOptions) {
  const { activeFolder, currentSubpath, setCurrentSubpath } = navigation;
  const { getHandle, restoreLocalFolder, localStatus } = local;
  const [refreshing, setRefreshing] = useState(false);
  const busyRef = useRef(false);

  const canRefresh = activeFolder.sourceType === 'local';
  // Only a new pick can refresh a folder Foldary can't read again by itself
  const needsPick =
    canRefresh &&
    (activeLocalStatus === 'needs-remount' ||
      (NATIVE_SHELL ? !activeFolder.nativePath : activeLocalStatus === 'ready' && !getHandle(activeFolder.id)));

  const refreshTitle = needsPick ? 'Choose this folder again to refresh it (F5)' : 'Refresh (F5)';

  /** Resolves to the new entries of the open folder, or null when nothing was rescanned. */
  const refresh = useCallback(async (): Promise<FileEntry[] | null> => {
    if (!canRefresh || busyRef.current) return null;
    if (needsPick) {
      await chooseLocalFolderAgain(activeFolder.id);
      return null;
    }
    busyRef.current = true;
    setRefreshing(true);
    const before = activeRootEntries;
    try {
      const others = overlappingFavorites(favorites, activeFolder).filter((f) => localStatus[f.id] === 'ready');
      const [entries] = await Promise.all([
        restoreLocalFolder(activeFolder.id, true, activeFolder.nativePath),
        ...others.map((f) => restoreLocalFolder(f.id, false, f.nativePath)),
      ]);
      if (!entries) {
        notify(
          NATIVE_SHELL
            ? `"${activeFolder.name}" could not be read. It may have been moved or deleted`
            : `Access to "${activeFolder.name}" was not granted`,
          'info'
        );
        return null;
      }
      const stay = nearestExistingSubpath(currentSubpath, entries);
      if (stay !== currentSubpath) {
        setCurrentSubpath(stay);
        notify(`"${currentSubpath.split('/').pop()}" is no longer there. Showing "${stay.split('/').pop() || activeFolder.name}"`, 'info');
      }
      notify(refreshSummary(activeFolder.name, diffEntries(before, entries)), 'success');
      return entries;
    } finally {
      busyRef.current = false;
      setRefreshing(false);
    }
  }, [
    activeFolder,
    activeRootEntries,
    canRefresh,
    chooseLocalFolderAgain,
    currentSubpath,
    favorites,
    localStatus,
    needsPick,
    notify,
    restoreLocalFolder,
    setCurrentSubpath,
  ]);

  return { canRefresh, refreshing, refreshTitle, refresh };
}

export type RefreshActions = ReturnType<typeof useRefresh>;
