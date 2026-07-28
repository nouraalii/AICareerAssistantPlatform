import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  title?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  toasts = signal<Toast[]>([]);

  show(type: ToastType, message: string, title?: string, duration = 4000) {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: Toast = { id, type, message, title };
    
    // Defer signal update to avoid NG0100 during interceptors
    setTimeout(() => {
      this.toasts.update(current => [...current, newToast]);
    });

    if (duration > 0) {
      setTimeout(() => this.remove(id), duration);
    }
  }

  success(message: string, title?: string, duration?: number) {
    this.show('success', message, title, duration);
  }

  error(message: string, title?: string, duration = 6000) {
    this.show('error', message, title, duration);
  }

  info(message: string, title?: string, duration?: number) {
    this.show('info', message, title, duration);
  }

  remove(id: string) {
    setTimeout(() => {
      this.toasts.update(current => current.filter(t => t.id !== id));
    });
  }
}
