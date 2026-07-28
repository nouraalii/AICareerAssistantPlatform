import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AiToolsService {
  constructor(private http: HttpClient, private api: ApiService) {}

  generateInterviewQuestions(cvId: string, targetRole?: string): Observable<any> {
    return this.http.post<any>(`${this.api.baseUrl}/ai/interview-questions`, { cvId, targetRole }, {
      headers: this.api.getHeaders()
    });
  }

  generateCoverLetter(cvId: string, jobDescription: string, applicantName?: string): Observable<any> {
    return this.http.post<any>(`${this.api.baseUrl}/ai/cover-letter`, { cvId, jobDescription, applicantName }, {
      headers: this.api.getHeaders()
    });
  }

  rewriteSection(sectionText: string, targetRole?: string): Observable<any> {
    return this.http.post<any>(`${this.api.baseUrl}/ai/rewrite-section`, { sectionText, targetRole }, {
      headers: this.api.getHeaders()
    });
  }

  checkJobMatch(cvId: string, jobDescription: string): Observable<any> {
    return this.http.post<any>(`${this.api.baseUrl}/ai/job-match`, { cvId, jobDescription }, {
      headers: this.api.getHeaders()
    });
  }
}
