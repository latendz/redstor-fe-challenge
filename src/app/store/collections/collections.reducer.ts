import { createReducer, on } from '@ngrx/store';
import { CollectionsActions } from './collections.actions';
import { ICollection } from '@app/interfaces/collection.interface';

export const collectionsFeatureKey = 'collections';

export interface CacheEntry<T> {
  data: T;
  fetchedAt: number;
}

export interface State {
  pages: Record<string, CacheEntry<ICollection[]> | undefined>;
  loading: Record<string, boolean | undefined>;
  error: Record<string, string | null | undefined>;
}

export const initialState: State = {
  pages: {},
  loading: {},
  error: {},
};

export const reducer = createReducer(
  initialState,

  on(CollectionsActions.loadCollections, (state, { page, perPage }) => {
    const key = `${page}|${perPage}`;
    return {
      ...state,
      loading: { ...state.loading, [key]: true },
      error: { ...state.error, [key]: null },
    };
  }),

  on(CollectionsActions.loadCollectionsSuccess, (state, { key, data, fetchedAt }) => ({
    ...state,
    pages: { ...state.pages, [key]: { data, fetchedAt } },
    loading: { ...state.loading, [key]: false },
    error: { ...state.error, [key]: null },
  })),

  on(CollectionsActions.loadCollectionsFailure, (state, { key, error }) => ({
    ...state,
    loading: { ...state.loading, [key]: false },
    error: { ...state.error, [key]: error },
  }))
);
