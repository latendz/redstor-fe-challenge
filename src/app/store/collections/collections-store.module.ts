import { NgModule } from '@angular/core';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

import { collectionsFeatureKey, reducer } from './collections.reducer';
import { CollectionsEffects } from './collections.effects';

@NgModule({
  imports: [
    StoreModule.forFeature(collectionsFeatureKey, reducer),
    EffectsModule.forFeature([CollectionsEffects]),
  ],
})
export class CollectionsStoreModule {}
