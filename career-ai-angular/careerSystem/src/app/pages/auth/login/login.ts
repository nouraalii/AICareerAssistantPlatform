import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  template: `
    <div class="auth-form-container">
      <div class="auth-header">
        <h1>Welcome back</h1>
        <p>Enter your details to access your dashboard.</p>
      </div>

      <div class="api-error" *ngIf="errorMessage">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
        <span>{{ errorMessage }}</span>
      </div>

      <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="auth-form">
        
        <div class="form-group">
          <label for="email">Email</label>
          <input 
            type="email" 
            id="email" 
            formControlName="email" 
            placeholder="name@example.com"
            [class.is-invalid]="f['email'].invalid && (f['email'].dirty || f['email'].touched)"
          >
          <div class="error-msg" *ngIf="f['email'].invalid && (f['email'].dirty || f['email'].touched)">
            <span *ngIf="f['email'].errors?.['required']">Email is required.</span>
            <span *ngIf="f['email'].errors?.['email']">Please enter a valid email address.</span>
          </div>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input 
            type="password" 
            id="password" 
            formControlName="password" 
            placeholder="••••••••"
            [class.is-invalid]="f['password'].invalid && (f['password'].dirty || f['password'].touched)"
          >
          <div class="error-msg" *ngIf="f['password'].invalid && (f['password'].dirty || f['password'].touched)">
            <span *ngIf="f['password'].errors?.['required']">Password is required.</span>
          </div>
        </div>

        <button type="submit" class="btn-submit" [disabled]="loginForm.invalid || isLoading">
          <span *ngIf="!isLoading">Sign in</span>
          <span *ngIf="isLoading" class="spinner"></span>
        </button>

      </form>

      <div class="auth-footer-link">
        Don't have an account? <a routerLink="/auth/register">Sign up</a>
      </div>
    </div>
  `,
  styles: [`
    .auth-form-container {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .auth-header {
      text-align: left;
      margin-bottom: 0.5rem;
    }

    .auth-header h1 {
      font-size: 1.75rem;
      font-weight: 700;
      color: #111;
      margin-bottom: 0.5rem;
      letter-spacing: -0.02em;
    }

    .auth-header p {
      font-size: 0.95rem;
      color: #666;
    }

    .api-error {
      background: #FFF1F2;
      border: 1px solid #FFE4E6;
      color: #E11D48;
      padding: 0.75rem 1rem;
      border-radius: 0.5rem;
      font-size: 0.875rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-weight: 500;
    }

    .auth-form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    label {
      font-size: 0.875rem;
      font-weight: 500;
      color: #333;
    }

    input {
      padding: 0.75rem 1rem;
      border: 1px solid #E5E7EB;
      border-radius: 0.5rem;
      font-size: 1rem;
      color: #111;
      transition: all 0.2s ease;
      background: #F9FAFB;
      font-family: inherit;
    }

    input:hover {
      border-color: #D1D5DB;
    }

    input:focus {
      outline: none;
      border-color: #FF5500;
      background: #FFF;
      box-shadow: 0 0 0 3px rgba(255, 85, 0, 0.1);
    }

    input.is-invalid {
      border-color: #F43F5E;
      background: #FFF1F2;
    }
    input.is-invalid:focus {
      box-shadow: 0 0 0 3px rgba(244, 63, 94, 0.1);
    }

    .error-msg {
      font-size: 0.75rem;
      color: #F43F5E;
      font-weight: 500;
      margin-top: 0.2rem;
    }

    .btn-submit {
      margin-top: 0.5rem;
      padding: 0.75rem;
      border: none;
      border-radius: 0.5rem;
      background: #FF5500;
      color: #FFF;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 3rem; /* Fixed height for spinner stability */
    }

    .btn-submit:hover:not(:disabled) {
      background: #E64D00;
      transform: translateY(-1px);
    }

    .btn-submit:disabled {
      background: #FCA5A5; /* Lighter shade of orange/red for disabled */
      cursor: not-allowed;
      opacity: 0.7;
    }

    .spinner {
      display: inline-block;
      width: 1.25rem;
      height: 1.25rem;
      border: 2px solid rgba(255,255,255,0.3);
      border-radius: 50%;
      border-top-color: #FFF;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .auth-footer-link {
      text-align: center;
      font-size: 0.9rem;
      color: #666;
      margin-top: 0.5rem;
    }
    
    .auth-footer-link a {
      color: #FF5500;
      font-weight: 600;
      text-decoration: none;
    }
    .auth-footer-link a:hover {
      text-decoration: underline;
    }
  `]
})
export class Login {
  loginForm: FormGroup;
  errorMessage = '';
  isLoading = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService, 
    private router: Router
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  // Convenience getter for easy access to form fields in template
  get f() { return this.loginForm.controls; }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const credentials = this.loginForm.value;

    this.authService.login(credentials).subscribe({
      next: (res) => {
        setTimeout(() => {
          this.isLoading = false;
          if (res.success || res.token) {
            this.router.navigate(['/dashboard']);
          } else {
            this.errorMessage = res.message || 'Login failed.';
          }
        });
      },
      error: (err) => {
        setTimeout(() => {
          this.isLoading = false;
          this.errorMessage = err.error?.message || 'Invalid credentials. Please try again.';
        });
      }
    });
  }
}
