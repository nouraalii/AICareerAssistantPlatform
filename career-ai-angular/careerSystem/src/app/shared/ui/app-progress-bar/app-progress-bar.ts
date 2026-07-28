import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  template: `
    <div class="progress-wrapper">
      @if (label) {
        <div class="progress-header">
          <span class="progress-label">{{ label }}</span>
          <span class="progress-value">{{ value }}%</span>
        </div>
      }
      <div class="progress-track" [style.height.px]="height">
        <div 
          class="progress-fill" 
          [style.width.%]="clampedValue" 
          [style.backgroundColor]="color">
        </div>
      </div>
    </div>
  `,
  styles: [`
    .progress-wrapper {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: var(--space-1);
    }
    
    .progress-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: var(--text-sm);
      font-weight: 500;
    }

    .progress-label {
      color: var(--text-secondary);
    }

    .progress-value {
      color: var(--text-primary);
      font-weight: 600;
    }

    .progress-track {
      width: 100%;
      background-color: var(--color-slate-100);
      border-radius: var(--radius-full);
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      border-radius: var(--radius-full);
      transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
  `]
})
export class AppProgressBar {
  @Input() value: number = 0;
  @Input() label?: string;
  @Input() height: number = 8;
  @Input() color: string = 'var(--color-primary-500)';

  get clampedValue() {
    return Math.min(Math.max(this.value, 0), 100);
  }
}
