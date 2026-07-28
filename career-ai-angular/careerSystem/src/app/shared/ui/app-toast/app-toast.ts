import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    @if (visible) {
      <div class="app-toast" [class]="variantClass">
        <span class="icon">{{ icon }}</span>
        <span class="message">{{ message }}</span>
        <button class="close-btn" (click)="close()">×</button>
      </div>
    }
  `,
  styles: [`
    .app-toast {
      position: fixed;
      bottom: var(--space-6);
      right: var(--space-6);
      display: flex;
      align-items: center;
      gap: var(--space-3);
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      z-index: var(--z-toast);
      animation: slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      min-width: 300px;
      max-width: 400px;
    }

    .message {
      flex: 1;
      font-size: var(--text-sm);
      font-weight: 500;
    }

    .close-btn {
      background: none;
      border: none;
      font-size: var(--text-xl);
      cursor: pointer;
      opacity: 0.6;
      color: inherit;
    }
    .close-btn:hover { opacity: 1; }

    .variant-success { background-color: var(--color-success); color: white; }
    .variant-error { background-color: var(--color-danger); color: white; }
    .variant-info { background-color: var(--color-primary-600); color: white; }

    @keyframes slideIn {
      from { transform: translateY(100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `]
})
export class AppToast implements OnInit {
  @Input() message: string = '';
  @Input() variant: 'success' | 'error' | 'info' = 'info';
  @Input() duration: number = 3000;
  
  @Output() closed = new EventEmitter<void>();

  visible = true;

  get icon() {
    switch(this.variant) {
      case 'success': return '✓';
      case 'error': return '⚠';
      case 'info': return 'ℹ';
    }
  }

  get variantClass() { return `variant-${this.variant}`; }

  ngOnInit() {
    if (this.duration > 0) {
      setTimeout(() => this.close(), this.duration);
    }
  }

  close() {
    this.visible = false;
    this.closed.emit();
  }
}
