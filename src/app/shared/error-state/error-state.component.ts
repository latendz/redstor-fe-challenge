import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-error-state',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, MatCardModule],
  templateUrl: './error-state.component.html',
  styleUrls: ['./error-state.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorStateComponent {

  @Input() loading = false;
  @Input() error: string | null = null;
  @Input() notFound = false;
  @Input() icon: string = 'error_outline';
  @Input() retryLabel?: string;
  @Output() retry = new EventEmitter<void>();

  get visible(): boolean {
    return !this.loading && (this.notFound || !!this.error);
  }

  onRetry(): void {
    this.retry.emit();
  }
}
