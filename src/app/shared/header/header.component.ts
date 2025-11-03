import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@ngneat/transloco';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { BreadcrumbsComponent } from '../breadcrumbs/breadcrumbs.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    RouterModule,
    TranslocoModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    BreadcrumbsComponent
  ]
})
export class HeaderComponent {
  activeLang = this.transloco.getActiveLang() || 'en';

  constructor(private transloco: TranslocoService) {
    this.transloco.langChanges$.subscribe(lang => {
      this.activeLang = lang;
      localStorage.setItem('lang', lang);
    });
  }

  get activeLangLabel(): string {
    return this.activeLang === 'fr' ? 'Français' : 'English';
  }

  setLang(lang: 'en' | 'fr') {
    if (lang !== this.activeLang) this.transloco.setActiveLang(lang);
  }
}
