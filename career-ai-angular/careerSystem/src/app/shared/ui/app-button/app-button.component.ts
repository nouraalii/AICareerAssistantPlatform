import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button 
      class="app-btn" 
      [ngClass]="[variantClass, sizeClass]"
      [disabled]="disabled || loading"
      (click)="onClick($event)">
      @if (loading) {
        <span class="spinner-icon"></span>
      } @else {
        <ng-content></ng-content>
      }
    </button>
  `,
  styles: [`
    .app-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-2);
      font-family: var(--font-primary);
      font-weight: 500;
      border: 1px solid transparent;
      border-radius: var(--radius-md);
      cursor: pointer;
      transition: var(--transition-smooth);
    }
    
    .app-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    /* Sizes */
    .size-sm { padding: var(--space-1) var(--space-3); font-size: var(--text-sm); }
    .size-md { padding: var(--space-2) var(--space-4); font-size: var(--text-base); }
    .size-lg { padding: var(--space-3) var(--space-6); font-size: var(--text-lg); }

    /* Variants */
    .variant-primary {
      background-color: var(--color-primary-600);
      color: #fff;
    }
    .variant-primary:hover:not(:disabled) {
      background-color: var(--color-primary-700);
    }

    .variant-secondary {
      background-color: transparent;
      border-color: var(--border-default);
      color: var(--text-primary);
    }
    .variant-secondary:hover:not(:disabled) {
      background-color: var(--color-slate-100);
    }

    .variant-ghost {
      background-color: transparent;
      color: var(--color-primary-600);
    }
    .variant-ghost:hover:not(:disabled) {
      background-color: var(--color-primary-50);
    }

    .variant-danger {
      background-color: var(--color-danger);
      color: #fff;
    }
    .variant-danger:hover:not(:disabled) {
      background-color: var(--color-danger-dark);
    }

    .spinner-icon {
      width: 1rem;
      height: 1rem;
      border: 2px solid currentColor;
      border-right-color: transparent;
      border-radius: 50%;
      animation: spin 0.75s linear infinite;
    }
    @keyframes spin {
      100% { transform: rotate(360deg); }
    }
  `]
})
export class AppButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'ghost' | 'danger' = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() disabled = false;
  @Input() loading = false;
  
  @Output() clicked = new EventEmitter<MouseEvent>();

  get variantClass() { return `variant-${this.variant}`; }
  get sizeClass() { return `size-${this.size}`; }

  onClick(event: MouseEvent) {
    if (!this.disabled && !this.loading) {
      this.clicked.emit(event);
    }
  }
}
