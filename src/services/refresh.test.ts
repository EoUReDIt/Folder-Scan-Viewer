import { describe, expect, it } from 'vitest';
import { FavoriteFolder } from '../types/foldary';
import { entry } from '../test/entries';
import { diffEntries, nearestExistingSubpath, overlappingFavorites, refreshSummary } from './refresh';

describe('diffEntries', () => {
  it('counts added, removed and changed items by path', () => {
    const before = [entry('a.txt', { size: 1 }), entry('b.txt'), entry('Docs/'), entry('Docs/c.md', { dateModified: 1 })];
    const after = [entry('a.txt', { size: 2 }), entry('Docs/', { dateModified: 5 }), entry('Docs/c.md', { dateModified: 1 }), entry('new.pdf'), entry('New/')];
    expect(diffEntries(before, after)).toEqual({ added: 2, removed: 1, changed: 1 });
  });
  it('reports nothing for identical scans', () => {
    const scan = [entry('a.txt', { dateModified: 1 }), entry('Docs/')];
    expect(diffEntries(scan, scan.map((e) => ({ ...e, id: `x_${e.id}` })))).toEqual({ added: 0, removed: 0, changed: 0 });
  });
});

describe('refreshSummary', () => {
  it('lists only the kinds of change that happened', () => {
    expect(refreshSummary('Projects', { added: 3, removed: 1, changed: 0 })).toBe('Refreshed "Projects" · 3 added, 1 removed');
    expect(refreshSummary('Projects', { added: 0, removed: 0, changed: 2 })).toBe('Refreshed "Projects" · 2 changed');
    expect(refreshSummary('Projects', { added: 0, removed: 0, changed: 0 })).toBe('Refreshed "Projects" · no changes');
  });
});

describe('overlappingFavorites', () => {
  const fav = (id: string, path: string, extra: Partial<FavoriteFolder> = {}): FavoriteFolder => ({
    id, name: id, path, sortBy: 'name', sortOrder: 'asc', foldersFirst: true, sourceType: 'local', ...extra,
  });
  const active = fav('root', 'C:\\Work\\Projects', { nativePath: 'C:\\Work\\Projects' });
  it('finds pinned folders inside, above, or equal to the open one', () => {
    const favorites = [
      active,
      fav('inside', 'C:\\Work\\Projects\\Site'),
      fav('above', 'c:\\work'),
      fav('same', 'C:\\Work\\Projects'),
      fav('sibling', 'C:\\Work\\ProjectsOld'),
      fav('other', 'D:\\Music'),
      fav('demo', 'C:\\Work\\Projects\\Demo', { sourceType: 'demo' }),
    ];
    expect(overlappingFavorites(favorites, active).map((f) => f.id)).toEqual(['inside', 'above', 'same']);
  });
  it('matches browser favorites by their display path', () => {
    const browser = fav('b', 'Projects');
    expect(overlappingFavorites([browser, fav('sub', 'Projects/Site'), fav('x', 'Other')], browser).map((f) => f.id)).toEqual(['sub']);
  });
});

describe('nearestExistingSubpath', () => {
  const entries = [entry('A/'), entry('A/B/'), entry('A/B/file.txt'), entry('Z.txt')];
  it('keeps a subfolder that still exists', () => {
    expect(nearestExistingSubpath('A/B', entries)).toBe('A/B');
    expect(nearestExistingSubpath('', entries)).toBe('');
  });
  it('climbs to the nearest folder that still exists', () => {
    expect(nearestExistingSubpath('A/B/C/D', entries)).toBe('A/B');
    expect(nearestExistingSubpath('Gone/Deeper', entries)).toBe('');
  });
});
