import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { CollectionsActions } from './collections.actions';
import { UnsplashService } from '@app/services'; 
import { isFresh, makeKey } from './collections.cache';
import { selectFetchedAt, selectCollectionsRaw } from './collections.selectors';
import { catchError, map, switchMap, withLatestFrom } from 'rxjs/operators';
import { EMPTY, of } from 'rxjs';

@Injectable()
export class CollectionsEffects {
  private readonly actions$ = inject(Actions);
  private readonly store = inject(Store);
  private readonly unsplash = inject(UnsplashService);
  
  loadCollections$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CollectionsActions.loadCollections),
      switchMap(({ page, perPage, force }) => {
        const key = makeKey(page, perPage);

        const fetchedAt$ = this.store.select(selectFetchedAt(page, perPage));
        const cached$ = this.store.select(selectCollectionsRaw(page, perPage));

        return fetchedAt$.pipe(
          withLatestFrom(cached$),
          switchMap(([fetchedAt, cached]) => {
            const canUseCache = !force && isFresh(fetchedAt) && (cached?.length ?? 0) > 0;

            if (canUseCache) {
              return EMPTY;
            }
            return this.unsplash.listCollections(page, perPage).pipe(
              map((data) =>
                CollectionsActions.loadCollectionsSuccess({
                  key,
                  data,
                  fetchedAt: Date.now(),
                })
              ),
              catchError((err) =>
                of(
                  CollectionsActions.loadCollectionsFailure({
                    key,
                    error: err?.message ?? 'Failed to load collections',
                  })
                )
              )
            );
          })
        );
      })
    )
  );
}
