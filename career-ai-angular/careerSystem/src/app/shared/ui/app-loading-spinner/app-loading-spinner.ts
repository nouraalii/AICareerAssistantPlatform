import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    <div class="spinner-container" [style.minHeight.px]="minHeight">
      <div class="spinner" [style.width.px]="size" [style.height.px]="size" [style.color]="color"></div>
      @if (message) {
        <span class="spinner-message">{{ message }}</span>
      }
    </div>
  `,
  styles: [`
    .spinner-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--space-3);
      width: 100%;
    }
    
    .spinner {
      border: 3px solid var(--color-slate-200);
      border-radius: 50%;
      border-top-color: currentColor;
      animation: spin 0.8s linear infinite;
    }
    
    .spinner-message {
      color: var(--text-secondary);
      font-size: var(--text-sm);
      font-weight: 500;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class AppLoadingSpinner {
  @Input() size = 32;
  @Input() color = 'var(--color-primary-600)';
  @Input() message?: string;
  @Input() minHeight = 200;
}
