import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink, Params } from '@angular/router';
import { NgIf, NgClass, NgFor } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MediaCardInput } from './card.models';

@Component({
  selector: 'app-media-card',
  standalone: true,
  imports: [NgIf, NgClass, NgFor, RouterLink, MatIconModule],
  templateUrl: './media-card.component.html',
  styleUrls: ['./media-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MediaCardComponent {
  @Input({ required: true }) card!: MediaCardInput;
  @Input() lazy = true;
  @Input() queryParams?: Params | null;
  @Input() queryParamsHandling: 'merge' | 'preserve' | '' | null = null;
  @Output() pressed = new EventEmitter<MediaCardInput>();

  private isCollection(card: MediaCardInput): card is Extract<MediaCardInput, { variant: 'collection' }> {
    return card.variant === 'collection';
  }
  private isPhoto(card: MediaCardInput): card is Extract<MediaCardInput, { variant: 'photo' }> {
    return card.variant === 'photo';
  }
  private isDetail(card: MediaCardInput): card is Extract<MediaCardInput, { variant: 'detail' }> {
    return card.variant === 'detail';
  }

  get title(): string | null {
    return this.isCollection(this.card) ? this.card.title : null;
  }
  get likes(): number | null {
    return this.isPhoto(this.card) && this.card.likes != null ? this.card.likes : null;
  }
  get chips(): string[] {
    return this.isDetail(this.card) ? (this.card.chips ?? []) : [];
  }

  onClick() {
    if (!this.card.routerLink) this.pressed.emit(this.card);
  }

  get ariaLabel() {
    if (this.card.ariaLabel) return this.card.ariaLabel;
    if (this.isCollection(this.card) && this.card.title) return `Open collection ${this.card.title}`;
    if (this.isPhoto(this.card)) return 'Open photo';
    return 'Open item';
  }
}
