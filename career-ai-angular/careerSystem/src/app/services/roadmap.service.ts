import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ApiResponse, Roadmap } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class RoadmapService {
  constructor(private http: HttpClient, private api: ApiService) {}

  generateRoadmap(analysisId: string, targetRole: string): Observable<ApiResponse<Roadmap>> {
    return this.http.post<ApiResponse<Roadmap>>(`${this.api.baseUrl}/roadmap/generate`, { analysisId, targetRole });
  }

  getLatestRoadmap(userId: string): Observable<ApiResponse<Roadmap>> {
    return this.http.get<ApiResponse<Roadmap>>(`${this.api.baseUrl}/roadmap/${userId}/latest`);
  }

  updateStepStatus(roadmapId: string, stepId: string, status: 'not_started' | 'in_progress' | 'completed'): Observable<ApiResponse<Roadmap>> {
    return this.http.patch<ApiResponse<Roadmap>>(`${this.api.baseUrl}/roadmap/${roadmapId}/steps/${stepId}`, { status });
  }
}
