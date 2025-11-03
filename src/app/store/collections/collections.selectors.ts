import { createFeatureSelector, createSelector } from '@ngrx/store';
import { collectionsFeatureKey, State } from './collections.reducer';
import { makeKey } from './collections.cache';
import { MediaCardCollection } from '@app/shared/media-card/card.models';
import { toCollectionCard } from '@app/shared/media-card/card.adapters'; 

export const selectCollectionsState =
  createFeatureSelector<State>(collectionsFeatureKey);

export const selectPageEntry = (page: number, perPage: number) =>
  createSelector(selectCollectionsState, s => s.pages[makeKey(page, perPage)]);

export const selectCollectionsRaw = (page: number, perPage: number) =>
  createSelector(selectPageEntry(page, perPage), e => e?.data ?? []);

export const selectCollectionsCards = (page: number, perPage: number) =>
  createSelector(selectCollectionsRaw(page, perPage), raw =>
    raw.map(toCollectionCard) as MediaCardCollection[]
  );

export const selectFetchedAt = (page: number, perPage: number) =>
  createSelector(selectPageEntry(page, perPage), e => e?.fetchedAt);

export const selectLoading = (page: number, perPage: number) =>
  createSelector(selectCollectionsState, s => s.loading[makeKey(page, perPage)] === true);

export const selectError = (page: number, perPage: number) =>
  createSelector(selectCollectionsState, s => s.error[makeKey(page, perPage)] ?? null);
