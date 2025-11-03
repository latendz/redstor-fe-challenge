import { reducer, initialState, State } from '../collections.reducer';
import { CollectionsActions } from '../collections.actions';

const key = (page: number, perPage: number) => `${page}|${perPage}`;

describe('collections.reducer', () => {
  it('load → sets loading flag for key', () => {
    const state = reducer(initialState, CollectionsActions.loadCollections({ page: 3, perPage: 12 }));
    expect(state.loading[key(3,12)]).toBeTrue();
  });

  it('success → stores page, clears loading & error', () => {
    const k = key(2, 12);
    const action = CollectionsActions.loadCollectionsSuccess({
      key: k,
      data: [{ id: 1, title: 'X' } as any],
      fetchedAt: Date.now(),
    });
    const state = reducer(
      { ...initialState, loading: { [k]: true }, error: { [k]: 'x' } } as State,
      action
    );

    expect(state.pages[k]).toBeTruthy();
    expect(state.pages[k]!.data.length).toBe(1); 
    expect(state.loading[k]).toBeFalse();
    expect(state.error[k]).toBeNull();
  });

  it('failure → clears loading & sets error', () => {
    const k = key(5, 12);
    const action = CollectionsActions.loadCollectionsFailure({ key: k, error: 'boom' });
    const state = reducer({ ...initialState, loading: { [k]: true } } as State, action);
    expect(state.loading[k]).toBeFalse();
    expect(state.error[k]).toBe('boom');
  });
});
