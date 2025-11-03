import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { BreadcrumbsComponent } from '@app/shared/breadcrumbs/breadcrumbs.component';
import { MediaCardComponent } from '@app/shared/media-card/media-card.component';
import { TranslocoModule } from '@ngneat/transloco';
import { ErrorStateComponent } from '@app/shared/error-state/error-state.component';

@NgModule({
  declarations: [PhotoComponent],
  imports: [CommonModule, 
    RouterModule, 
    MatToolbarModule, 
    MatProgressBarModule, 
    MatCardModule, 
    MatIconModule, 
    BreadcrumbsComponent, 
    MediaCardComponent, 
    TranslocoModule, 
    ErrorStateComponent],
  exports: [PhotoComponent]
})
export class PhotoModule { }
