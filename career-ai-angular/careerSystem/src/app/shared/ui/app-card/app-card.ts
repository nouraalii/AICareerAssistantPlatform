import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="app-card" [class.no-padding]="noPadding">
      @if (title) {
        <div class="card-header">
          <h3 class="card-title">{{ title }}</h3>
          <ng-content select="[header-actions]"></ng-content>
        </div>
      }
      <div class="card-body">
        <ng-content></ng-content>
      </div>
      @if (hasFooter) {
        <div class="card-footer">
          <ng-content select="[footer]"></ng-content>
        </div>
      }
    </div>
  `,
  styles: [`
    .app-card {
      background-color: var(--bg-surface);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--border-light);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    
    .card-header {
      padding: var(--space-4) var(--space-5);
      border-bottom: 1px solid var(--border-light);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .card-title {
      font-size: var(--text-lg);
      font-weight: 600;
      color: var(--text-primary);
      margin: 0;
    }

    .card-body {
      padding: var(--space-5);
      flex: 1;
    }

    .app-card.no-padding .card-body {
      padding: 0;
    }

    .card-footer {
      padding: var(--space-4) var(--space-5);
      background-color: var(--color-slate-50);
      border-top: 1px solid var(--border-light);
    }
  `]
})
export class AppCard {
  @Input() title?: string;
  @Input() noPadding = false;
  hasFooter = false;
}
