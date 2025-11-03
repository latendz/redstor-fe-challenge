import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { CollectionsActions } from './collections.actions';
import * as Selectors from './collections.selectors';
import { Observable } from 'rxjs';
import { MediaCardCollection } from '@app/shared/media-card/card.models';

@Injectable({ providedIn: 'root' })
export class CollectionsFacade {
  private readonly store = inject(Store);

  load(page: number, perPage: number, force = false): void {
    this.store.dispatch(CollectionsActions.loadCollections({ page, perPage, force }));
  }

  collections$(page: number, perPage: number): Observable<MediaCardCollection[]> {
    return this.store.select(Selectors.selectCollectionsCards(page, perPage));
  }

  loading$(page: number, perPage: number): Observable<boolean> {
    return this.store.select(Selectors.selectLoading(page, perPage));
  }

  error$(page: number, perPage: number): Observable<string | null> {
    return this.store.select(Selectors.selectError(page, perPage));
  }
}
