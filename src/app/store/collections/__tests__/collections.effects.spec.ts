import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { Observable, ReplaySubject, of } from 'rxjs';

import { CollectionsEffects } from '../collections.effects';
import { CollectionsActions } from '../collections.actions';
import { UnsplashService } from '@app/services';
import { initialState as reducerInitial, State as SliceState } from '../collections.reducer';

type Root = { collections: SliceState };

const key = (page: number, perPage: number) => `${page}|${perPage}`;

describe('CollectionsEffects', () => {
  let actions$: Observable<any>;
  let effects: CollectionsEffects;
  let store: MockStore<Root>;
  let api: jasmine.SpyObj<UnsplashService>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CollectionsEffects,
        provideMockActions(() => actions$),
        provideMockStore<Root>({ initialState: { collections: reducerInitial } as Root }),
        { provide: UnsplashService, useValue: jasmine.createSpyObj('UnsplashService', ['listCollections']) },
      ],
    });

    effects = TestBed.inject(CollectionsEffects);
    store = TestBed.inject(MockStore) as MockStore<Root>;
    api = TestBed.inject(UnsplashService) as jasmine.SpyObj<UnsplashService>;
  });

  it('cache MISS → calls API and dispatches success', (done) => {
    api.listCollections.and.returnValue(of([{ id: 1, title: 'A' } as any]));
    const actions = new ReplaySubject<any>(1);
    actions.next(CollectionsActions.loadCollections({ page: 2, perPage: 12 }));
    actions$ = actions.asObservable();

    effects.loadCollections$.subscribe((a) => {
  expect(api.listCollections).toHaveBeenCalledWith(2, 12);
  expect(a.type).toBe(CollectionsActions.loadCollectionsSuccess.type);

  if ('data' in a) {
    expect(Array.isArray(a.data)).toBeTrue();
    expect(typeof a.fetchedAt).toBe('number');
    done();
  } else {
    fail('expected success action');
  }
});

  });

  it('cache HIT → skips API & emits nothing', (done) => {
    const now = Date.now();
    store.setState({
      collections: {
        pages: { [key(1, 12)]: { data: [{ id: 99 } as any], fetchedAt: now } },
        loading: {},
        error: {},
      },
    } as Root);

    const actions = new ReplaySubject<any>(1);
    actions.next(CollectionsActions.loadCollections({ page: 1, perPage: 12 }));
    actions$ = actions.asObservable();

    let emitted = false;
    effects.loadCollections$.subscribe(() => (emitted = true));

    setTimeout(() => {
      expect(emitted).toBeFalse();
      expect(api.listCollections).not.toHaveBeenCalled();
      done();
    }, 50);
  });
});
