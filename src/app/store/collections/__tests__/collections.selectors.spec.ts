import {
  selectCollectionsCards,
  selectCollectionsRaw,
  selectLoading,       
  selectError,          
} from '../collections.selectors';
import { State as SliceState } from '../collections.reducer';

type Root = { collections: SliceState };
const key = (p: number, pp: number) => `${p}|${pp}`;

describe('collections.selectors', () => {
  const page = 1, perPage = 12, k = key(page, perPage);

  const root: Root = {
    collections: {
      pages: {
        [k]: {
          data: [
            { id: 10, title: 'T1', cover_photo: { urls: { small: 'u' } } } as any,
          ],
          fetchedAt: Date.now(),
        },
      },
      loading: { [k]: false },
      error: { [k]: null },
    },
  };

  it('selectCollectionsCards → maps to MediaCardCollection[]', () => {
    const selector = selectCollectionsCards(page, perPage);
    const cards = selector(root as any);
    expect(cards.length).toBe(1);
    expect(cards[0].variant).toBe('collection');
    expect(cards[0].id).toBe('10');
    expect(cards[0].title).toBe('T1');
  });

  it('selectLoading → boolean by key', () => {
    const sel = selectLoading(page, perPage);
    expect(sel(root as any)).toBeFalse();
  });

  it('selectError → string|null by key', () => {
    const sel = selectError(page, perPage);
    expect(sel(root as any)).toBeNull();
  });
});
