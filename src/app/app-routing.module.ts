
import { NgModule } from '@angular/core';
import { RouterModule, Routes, ExtraOptions } from '@angular/router';
import { HomeComponent, PhotoComponent } from './components';
import { ErrorStateComponent } from './shared/error-state/error-state.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Collections',
    data: { breadcrumb: 'Collections' }
  },

  {
    path: 'collection',
    loadChildren: () =>
      import('./components/collection/collection.module').then(m => m.CollectionModule),
    data: { breadcrumb: 'Collection' }
  },

  {
    path: 'collection/:collectionId/photo/:photoId',
    component: PhotoComponent,
    title: 'Photo',
    data: { breadcrumb: 'Photo' }
  },

  {
    path: '404',
    component: ErrorStateComponent,
    title: 'Page Not Found',
    data: { breadcrumb: 'Not Found' }
  },

  { path: '**', redirectTo: '404' }
];

const routerOpts: ExtraOptions = {
  scrollPositionRestoration: 'enabled', 
  anchorScrolling: 'enabled',
  paramsInheritanceStrategy: 'always'
};

@NgModule({
  imports: [RouterModule.forRoot(routes, routerOpts)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
