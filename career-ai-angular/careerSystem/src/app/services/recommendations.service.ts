import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ApiResponse, Recommendation } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class RecommendationsService {
  constructor(private http: HttpClient, private api: ApiService) {}

  getRecommendations(analysisId: string): Observable<ApiResponse<Recommendation>> {
    return this.http.get<ApiResponse<Recommendation>>(`${this.api.baseUrl}/recommendations/${analysisId}`);
  }
}
