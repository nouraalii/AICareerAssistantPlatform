import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="app-badge" [ngClass]="variantClass">
      <ng-content></ng-content>
    </span>
  `,
  styles: [`
    .app-badge {
      display: inline-flex;
      align-items: center;
      padding: var(--space-1) var(--space-2);
      border-radius: var(--radius-full);
      font-size: var(--text-xs);
      font-weight: 600;
      font-family: var(--font-primary);
      white-space: nowrap;
    }

    /* Variants */
    .variant-default { background-color: var(--color-slate-100); color: var(--color-slate-700); border: 1px solid var(--color-slate-200); }
    .variant-success { background-color: var(--color-success-light); color: var(--color-success-dark); }
    .variant-warning { background-color: var(--color-warning-light); color: var(--color-warning-dark); }
    .variant-danger { background-color: var(--color-danger-light); color: var(--color-danger-dark); }
    .variant-primary { background-color: var(--color-primary-100); color: var(--color-primary-700); }
  `]
})
export class AppBadge {
  @Input() variant: 'default' | 'success' | 'warning' | 'danger' | 'primary' = 'default';

  get variantClass() { return `variant-${this.variant}`; }
}
