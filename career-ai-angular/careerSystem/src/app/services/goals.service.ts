import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GoalsService {
  constructor(private http: HttpClient, private api: ApiService) {}

  getGoals(): Observable<any> {
    return this.http.get<any>(`${this.api.baseUrl}/goals`, {
      headers: this.api.getHeaders()
    });
  }

  createGoal(goalData: {
    title: string;
    targetRole?: string;
    targetScore?: number;
    targetLevel?: string;
    deadline?: string;
  }): Observable<any> {
    return this.http.post<any>(`${this.api.baseUrl}/goals`, goalData, {
      headers: this.api.getHeaders()
    });
  }

  deleteGoal(goalId: string): Observable<any> {
    return this.http.delete<any>(`${this.api.baseUrl}/goals/${goalId}`, {
      headers: this.api.getHeaders()
    });
  }
}
