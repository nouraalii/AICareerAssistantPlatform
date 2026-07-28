import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ApiResponse, User } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  constructor(private http: HttpClient, private api: ApiService) {}

  getProfile(userId: string): Observable<ApiResponse<User>> {
    return this.http.get<ApiResponse<User>>(`${this.api.baseUrl}/profile/${userId}`);
  }

  updateProfile(data: Partial<User>): Observable<ApiResponse<User>> {
    return this.http.patch<ApiResponse<User>>(`${this.api.baseUrl}/profile`, data);
  }

  changePassword(oldPassword: string, newPassword: string): Observable<ApiResponse<any>> {
    return this.http.patch<ApiResponse<any>>(`${this.api.baseUrl}/profile/password`, { oldPassword, newPassword });
  }
}
