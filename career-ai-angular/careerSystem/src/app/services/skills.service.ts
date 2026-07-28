import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ApiResponse, SkillProgress } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class SkillsService {
  constructor(private http: HttpClient, private api: ApiService) {}

  getSkills(userId: string): Observable<ApiResponse<SkillProgress[]>> {
    return this.http.get<ApiResponse<SkillProgress[]>>(`${this.api.baseUrl}/skills/progress/${userId}`);
  }

  upsertSkill(skill: string, status: string, notes?: string): Observable<ApiResponse<SkillProgress>> {
    return this.http.post<ApiResponse<SkillProgress>>(`${this.api.baseUrl}/skills/progress`, { skill, status, notes });
  }

  deleteSkill(skillId: string): Observable<ApiResponse<SkillProgress>> {
    return this.http.delete<ApiResponse<SkillProgress>>(`${this.api.baseUrl}/skills/progress/${skillId}`);
  }
}
