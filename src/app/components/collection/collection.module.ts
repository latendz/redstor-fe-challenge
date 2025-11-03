import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CollectionComponent } from './collection.component';
import { BreadcrumbsComponent } from '@app/shared/breadcrumbs/breadcrumbs.component';
import { MediaCardComponent } from '@app/shared/media-card/media-card.component';
import { ErrorStateComponent } from '@app/shared/error-state/error-state.component';
import { TranslocoModule } from '@ngneat/transloco';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import {
  collectionsFeatureKey,
  reducer as collectionsReducer
} from '@app/store/collections/collections.reducer';
import { CollectionsEffects } from '@app/store/collections/collections.effects';

const routes: Routes = [
  {
    path: ':collectionId',
    component: CollectionComponent,
    title: 'Collection',
    data: { breadcrumb: 'Collection' }
  },
];

@NgModule({
  declarations: [CollectionComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    MatToolbarModule,
    MatProgressBarModule,
    MatCardModule,
    MatIconModule,
    BreadcrumbsComponent,
    MediaCardComponent,
    ErrorStateComponent,
    TranslocoModule,

    StoreModule.forFeature(collectionsFeatureKey, collectionsReducer),
    EffectsModule.forFeature([CollectionsEffects]),
  ],
  exports: [CollectionComponent],
})
export class CollectionModule {}
