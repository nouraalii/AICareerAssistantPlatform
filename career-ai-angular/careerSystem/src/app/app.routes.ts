import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './services/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadComponent: () => import('./layouts/auth/auth').then(c => c.Auth),
    canActivate: [guestGuard],
    children: [
      {
        path: 'login',
        loadComponent: () => import('./pages/auth/login/login').then(c => c.Login)
      },
      {
        path: 'register',
        loadComponent: () => import('./pages/auth/register/register').then(c => c.Register)
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    loadComponent: () => import('./pages/public/landing/landing').then(c => c.LandingComponent),
    pathMatch: 'full'
  },
  {
    path: '',
    loadComponent: () => import('./layouts/main/main').then(c => c.Main),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/main/dashboard/dashboard').then(c => c.Dashboard)
      },
      {
        path: 'cv/upload',
        loadComponent: () => import('./pages/main/cv-upload/cv-upload').then(c => c.CvUpload)
      },
      {
        path: 'cv/analysis/:id',
        loadComponent: () => import('./pages/main/cv-analysis/cv-analysis').then(c => c.CvAnalysis)
      },
      {
        path: 'recommendations/:analysisId',
        loadComponent: () => import('./pages/main/recommendations/recommendations').then(c => c.Recommendations)
      },
      {
        path: 'roadmap',
        loadComponent: () => import('./pages/main/roadmap/roadmap').then(c => c.Roadmap)
      },
      {
        path: 'history',
        loadComponent: () => import('./pages/main/history/history').then(c => c.History)
      },
      {
        path: 'skills',
        loadComponent: () => import('./pages/main/skills/skills').then(c => c.Skills)
      },
      {
        path: 'profile',
        loadComponent: () => import('./pages/main/profile/profile').then(c => c.Profile)
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
