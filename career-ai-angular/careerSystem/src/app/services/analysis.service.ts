import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ApiResponse, Analysis } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class AnalysisService {
  constructor(private http: HttpClient, private api: ApiService) {}

  getAnalysis(analysisId: string): Observable<ApiResponse<Analysis>> {
    return this.http.get<ApiResponse<Analysis>>(`${this.api.baseUrl}/analysis/${analysisId}`);
  }
}
