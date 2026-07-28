import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiService } from './api.service';
import { Observable, tap } from 'rxjs';

export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  targetRole?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Use Angular Signals to store reactive state
  public currentUser = signal<UserProfile | null>(null);

  constructor(private http: HttpClient, private api: ApiService) {
    if (this.isLoggedIn()) {
      this.fetchProfile().subscribe({
        error: () => this.logout()
      });
    }
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.api.baseUrl}/auth/login`, credentials).pipe(
      tap(res => {
        const token = res.token || res.data?.token;
        if (res.success && token) {
          localStorage.setItem('token', token);
          this.fetchProfile().subscribe();
        }
      })
    );
  }

  register(data: any): Observable<any> {
    return this.http.post<any>(`${this.api.baseUrl}/auth/register`, data).pipe(
      tap(res => {
        const token = res.token || res.data?.token;
        if (res.success && token) {
          localStorage.setItem('token', token);
          this.fetchProfile().subscribe();
        }
      })
    );
  }


  fetchProfile(): Observable<any> {
    return this.http.get<any>(`${this.api.baseUrl}/user/profile`, {
      headers: this.api.getHeaders()
    }).pipe(
      tap(res => {
        if (res.success) {
          this.currentUser.set(res.data);
        }
      })
    );
  }

  updateProfile(data: any): Observable<any> {
    return this.http.put<any>(`${this.api.baseUrl}/user/profile`, data, {
      headers: this.api.getHeaders()
    }).pipe(
      tap(res => {
        if (res.success) {
          this.currentUser.set(res.data);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    this.currentUser.set(null);
  }
}
