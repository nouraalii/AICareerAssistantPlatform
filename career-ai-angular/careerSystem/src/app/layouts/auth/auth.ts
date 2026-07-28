import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="auth-layout">
      <div class="auth-container">
        <!-- Optional: A small brand header inside the auth layout -->
        <div class="auth-brand">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF5500" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span class="brand-text">Career AI</span>
        </div>
        
        <div class="auth-card">
          <router-outlet></router-outlet>
        </div>
        
        <div class="auth-footer">
          <p>© 2026 Career AI. All rights reserved.</p>
        </div>
      </div>
      
      <!-- Background Decorative Elements -->
      <div class="bg-shape shape-1"></div>
      <div class="bg-shape shape-2"></div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      font-family: 'Inter', sans-serif;
    }

    .auth-layout {
      position: relative;
      min-height: 100vh;
      background-color: #FAFAFA; /* Soft off-white background */
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: 2rem 1rem;
    }

    .auth-container {
      position: relative;
      z-index: 10;
      width: 100%;
      max-width: 440px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2rem;
    }

    .auth-brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .brand-text {
      font-size: 1.5rem;
      font-weight: 700;
      color: #111;
      letter-spacing: -0.03em;
    }

    .auth-card {
      width: 100%;
      background: #FFFFFF;
      border-radius: 1.25rem;
      padding: 2.5rem;
      box-shadow: 0 10px 40px -10px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05);
      border: 1px solid rgba(0,0,0,0.04);
    }

    .auth-footer {
      font-size: 0.875rem;
      color: #888;
    }

    /* Decorative Background Shapes */
    .bg-shape {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      z-index: 0;
      opacity: 0.15;
    }

    .shape-1 {
      width: 400px; height: 400px;
      background: #FF5500;
      top: -10%; left: -10%;
    }

    .shape-2 {
      width: 500px; height: 500px;
      background: #FF5500;
      bottom: -20%; right: -10%;
    }

    @media (max-width: 600px) {
      .auth-card {
        padding: 1.5rem;
      }
    }
  `]
})
export class Auth {}
