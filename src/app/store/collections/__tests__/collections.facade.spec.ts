import { TestBed } from '@angular/core/testing';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { CollectionsFacade } from '../collections.facade';
import { State as SliceState } from '../collections.reducer';
import { CollectionsActions } from '../collections.actions';
import { skip } from 'rxjs/operators';

type Root = { collections: SliceState };

const key = (p: number, pp: number) => `${p}|${pp}`;

describe('CollectionsFacade', () => {
  let store: MockStore<Root>;
  let facade: CollectionsFacade;
  let dispatched: any[] = [];

  const page = 1, perPage = 12;

  beforeEach(() => {
    dispatched = [];
    TestBed.configureTestingModule({
      providers: [
        CollectionsFacade,
        provideMockStore<Root>({
          initialState: {
            collections: {
              pages: { [key(page, perPage)]: { data: [{ id: 1 } as any], fetchedAt: Date.now() } },
              loading: { [key(page, perPage)]: false },
              error: { [key(page, perPage)]: null },
            },
          } as Root,
        }),
      ],
    });

    store = TestBed.inject(MockStore);
    spyOn(store, 'dispatch').and.callFake((a) => dispatched.push(a));
    facade = TestBed.inject(CollectionsFacade);
  });

  it('load() dispatches action', () => {
    facade.load(page, perPage);
    expect(dispatched.length).toBe(1);
    expect(dispatched[0].type).toBe(CollectionsActions.loadCollections.type);
    expect(dispatched[0].page).toBe(page);
    expect(dispatched[0].perPage).toBe(perPage);
  });

  it('collections$ selects adapted cards', (done) => {
    facade.collections$(page, perPage).subscribe((cards) => {
      expect(Array.isArray(cards)).toBeTrue();
      expect(cards[0].variant).toBe('collection');
      done();
    });
  });

  it('loading$ selects boolean', (done) => {
    facade.loading$(page, perPage).subscribe((v) => {
      expect(v).toBeFalse();
      done();
    });
  });

  it('error$ selects message or null', (done) => {
    facade.error$(page, perPage).subscribe((v) => {
      expect(v).toBeNull();
      done();
    });
  });
});
