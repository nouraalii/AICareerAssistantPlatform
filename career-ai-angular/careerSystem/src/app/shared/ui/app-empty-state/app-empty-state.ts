import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AppButtonComponent } from '../app-button/app-button.component';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [AppButtonComponent],
  template: `
    <div class="empty-state">
      <div class="icon-circle">
        <span class="icon">{{ icon }}</span>
      </div>
      <h3 class="title">{{ title }}</h3>
      <p class="description">{{ description }}</p>
      
      @if (actionLabel) {
        <div class="action-container">
          <app-button variant="primary" (clicked)="actionClicked.emit()">
            {{ actionLabel }}
          </app-button>
        </div>
      }
    </div>
  `,
  styles: [`
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: var(--space-10) var(--space-6);
      background-color: var(--bg-surface);
      border: 1px dashed var(--border-default);
      border-radius: var(--radius-lg);
    }

    .icon-circle {
      width: 64px;
      height: 64px;
      border-radius: var(--radius-full);
      background-color: var(--color-slate-100);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: var(--space-4);
    }

    .icon {
      font-size: var(--text-3xl);
    }

    .title {
      font-size: var(--text-lg);
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: var(--space-2);
    }

    .description {
      color: var(--text-secondary);
      font-size: var(--text-sm);
      max-width: 400px;
      margin-bottom: var(--space-6);
    }
  `]
})
export class AppEmptyState {
  @Input() icon: string = '📂';
  @Input() title: string = 'No data found';
  @Input() description: string = 'We could not find anything here.';
  @Input() actionLabel?: string;
  
  @Output() actionClicked = new EventEmitter<void>();
}
