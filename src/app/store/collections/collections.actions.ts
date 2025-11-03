import { createAction, props } from '@ngrx/store';
import { ICollection } from '@app/interfaces/collection.interface'; // raw Unsplash type

export const CollectionsActions = {
  loadCollections: createAction(
    '[Collections] Load Page',
    props<{ page: number; perPage: number; force?: boolean }>()
  ),

  loadCollectionsSuccess: createAction(
    '[Collections] Load Page Success',
    props<{ key: string; data: ICollection[]; fetchedAt: number }>() // store raw data
  ),

  loadCollectionsFailure: createAction(
    '[Collections] Load Page Failure',
    props<{ key: string; error: string }>()
  ),
};
