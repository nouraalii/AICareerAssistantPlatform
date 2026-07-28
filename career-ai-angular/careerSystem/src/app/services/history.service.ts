import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ApiResponse, PaginatedResponse, Analysis } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class HistoryService {
  constructor(private http: HttpClient, private api: ApiService) {}

  getHistory(userId: string, page = 1, limit = 10): Observable<PaginatedResponse<Analysis>> {
    return this.http.get<PaginatedResponse<Analysis>>(`${this.api.baseUrl}/history/${userId}?page=${page}&limit=${limit}`);
  }

  compareHistory(analysisIdA: string, analysisIdB: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.api.baseUrl}/history/compare?analysisIdA=${analysisIdA}&analysisIdB=${analysisIdB}`);
  }

  deleteHistory(analysisId: string): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.api.baseUrl}/history/${analysisId}`);
  }
}
