import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home.component';
import { NgModule } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { BreadcrumbsComponent } from '@app/shared/breadcrumbs/breadcrumbs.component';
import { MediaCardComponent } from '@app/shared/media-card/media-card.component';
import { TranslocoModule } from '@ngneat/transloco';
import { ErrorStateComponent } from '@app/shared/error-state/error-state.component';

@NgModule({
  declarations: [HomeComponent],
  imports: [CommonModule, 
    RouterModule, 
    MatToolbarModule, 
    MatProgressBarModule, 
    MatCardModule, 
    BreadcrumbsComponent, 
    MediaCardComponent, 
    RouterLink, 
    TranslocoModule, 
    ErrorStateComponent],
  exports: [HomeComponent]
})
export class HomeModule { }
