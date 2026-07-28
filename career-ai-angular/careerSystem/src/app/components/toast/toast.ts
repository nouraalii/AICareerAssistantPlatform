import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, Toast } from '../../services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container" aria-live="polite">
      <div *ngFor="let toast of toastService.toasts()" 
           class="toast-card" 
           [ngClass]="'toast-' + toast.type"
           role="alert">
        
        <div class="toast-icon">
          <svg *ngIf="toast.type === 'success'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          <svg *ngIf="toast.type === 'error'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          <svg *ngIf="toast.type === 'info'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
        </div>
        
        <div class="toast-content">
          <h4 *ngIf="toast.title">{{ toast.title }}</h4>
          <p>{{ toast.message }}</p>
        </div>

        <button class="toast-close" (click)="toastService.remove(toast.id)" aria-label="Close">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      pointer-events: none;
    }
    
    .toast-card {
      pointer-events: auto;
      background: #FFF;
      border-radius: 0.75rem;
      box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05);
      padding: 1rem;
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      width: 320px;
      max-width: calc(100vw - 2rem);
      animation: slideIn 0.3s ease-out forwards;
      border-left: 4px solid transparent;
    }
    
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    
    .toast-success { border-left-color: #10B981; }
    .toast-success .toast-icon { color: #10B981; }
    
    .toast-error { border-left-color: #EF4444; }
    .toast-error .toast-icon { color: #EF4444; }
    
    .toast-info { border-left-color: #3B82F6; }
    .toast-info .toast-icon { color: #3B82F6; }
    
    .toast-icon {
      width: 24px;
      height: 24px;
      flex-shrink: 0;
      margin-top: 0.1rem;
    }
    
    .toast-content {
      flex: 1;
    }
    
    .toast-content h4 {
      margin: 0 0 0.25rem 0;
      font-size: 0.9rem;
      font-weight: 600;
      color: #111;
      font-family: 'Inter', sans-serif;
    }
    
    .toast-content p {
      margin: 0;
      font-size: 0.85rem;
      color: #4B5563;
      line-height: 1.4;
      font-family: 'Inter', sans-serif;
    }
    
    .toast-close {
      background: none;
      border: none;
      color: #9CA3AF;
      cursor: pointer;
      padding: 0.25rem;
      margin: -0.25rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color 0.2s;
    }
    
    .toast-close:hover {
      color: #111;
    }
    
    @media (max-width: 600px) {
      .toast-container {
        bottom: 1rem;
        right: 1rem;
        left: 1rem;
      }
      .toast-card {
        width: 100%;
        max-width: 100%;
      }
    }
  `]
})
export class ToastContainer {
  toastService = inject(ToastService);
}
