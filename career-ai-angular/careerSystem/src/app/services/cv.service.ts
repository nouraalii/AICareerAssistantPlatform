import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ApiResponse, CV, Analysis } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class CvService {
  constructor(private http: HttpClient, private api: ApiService) {}

  getMyCVs(): Observable<ApiResponse<CV[]>> {
    return this.http.get<ApiResponse<CV[]>>(`${this.api.baseUrl}/cv`);
  }

  getCVById(cvId: string): Observable<ApiResponse<CV>> {
    return this.http.get<ApiResponse<CV>>(`${this.api.baseUrl}/cv/${cvId}`);
  }

  submitCV(title: string, content: string): Observable<ApiResponse<CV>> {
    return this.http.post<ApiResponse<CV>>(`${this.api.baseUrl}/cv`, { title, content });
  }

  uploadCVFile(title: string, file: File): Observable<ApiResponse<CV>> {
    const formData = new FormData();
    formData.append('cv', file);
    if (title) {
      formData.append('title', title);
    }
    return this.http.post<ApiResponse<CV>>(`${this.api.baseUrl}/cv/upload`, formData);
  }

  analyzeCV(cvId: string, targetRole?: string): Observable<ApiResponse<Analysis>> {
    const body = targetRole ? { targetRole } : {};
    return this.http.post<ApiResponse<Analysis>>(`${this.api.baseUrl}/cv/${cvId}/analyze`, body);
  }
}
