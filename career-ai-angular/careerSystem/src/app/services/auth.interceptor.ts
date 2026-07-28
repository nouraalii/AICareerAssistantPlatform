import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';
import { ToastService } from './toast.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const toastService = inject(ToastService);

  const token = authService.getToken();

  let authReq = req;
  if (token) {
    authReq = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authService.logout();
        router.navigate(['/auth/login']);
        toastService.error('Session expired. Please log in again.');
      } else if (error.status === 400) {
        // Validation errors usually come with an array or specific message
        const msg = error.error?.message || 'Invalid request parameters.';
        toastService.error(msg, 'Validation Error');
      } else if (error.status >= 500) {
        toastService.error('Something went wrong on our end. Please try again later.', 'Server Error');
      } else if (error.status === 403) {
        toastService.error('You do not have permission to perform this action.');
      } else if (error.status === 404) {
        // 404 is sometimes fine to handle locally, but good to have a fallback
        const msg = error.error?.message || 'Resource not found.';
        toastService.error(msg, 'Not Found');
      }
      return throwError(() => error);
    })
  );
};
