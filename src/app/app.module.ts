import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { reducers, metaReducers } from './store';
import { environment } from '@environments/environment';
import { HeaderComponent } from './shared/header/header.component';
import { BreadcrumbsComponent } from './shared/breadcrumbs/breadcrumbs.component';
import { MediaCardComponent } from './shared/media-card/media-card.component';
import { TranslocoRootModule } from './transloco-root.module';
import { CollectionsStoreModule } from './store/collections/collections-store.module';
import { UnsplashService } from './services';
import { UnsplashMockService } from './services/unsplash.mock';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AppRoutingModule,
    CollectionsStoreModule,

    // UI
    HeaderComponent,
    BreadcrumbsComponent,
    MediaCardComponent,
    TranslocoRootModule,

    // NgRx (root only)
    StoreModule.forRoot(reducers, {
      metaReducers,
      runtimeChecks: {
        strictStateImmutability: true,
        strictActionImmutability: true,
        strictActionSerializability: true,
        strictStateSerializability: true,
      },
    }),
    EffectsModule.forRoot([]), 
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: environment.production,
    }),
  ],
  providers: [
    {
       provide: UnsplashService,
      useClass: environment.mockApi ? UnsplashMockService : UnsplashService,
    }
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
