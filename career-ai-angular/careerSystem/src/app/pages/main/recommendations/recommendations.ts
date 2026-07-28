import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { RecommendationsService } from '../../../services/recommendations.service';
import { CvService } from '../../../services/cv.service';
import { RoadmapService } from '../../../services/roadmap.service';
import { Recommendation, CV } from '../../../models/api.models';

@Component({
  selector: 'app-recommendations',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="header">
        <h1>Career Growth Recommendations</h1>
        <p>Based on your AI analysis, here are the targeted skills and steps to reach your goal.</p>
      </div>

      <!-- Loading State -->
      <div class="loading-container" *ngIf="isLoading">
        <div class="spinner"></div>
        <p>{{ loadingMessage }}</p>
      </div>

      <!-- Error State -->
      <div class="error-container" *ngIf="errorMessage">
        <div class="error-icon">!</div>
        <h3>Oops</h3>
        <p>{{ errorMessage }}</p>
      </div>

      <div class="recommendations-content" *ngIf="!isLoading && !errorMessage && recommendation">
        
        <div class="grid-layout">
          <!-- Left Column -->
          <div class="left-col">
            <!-- Suggested Skills -->
            <div class="rec-card mb-4">
              <div class="card-header">
                <div class="icon-box bg-orange"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF5500" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg></div>
                <h2>Suggested Skills to Acquire</h2>
              </div>
              <div class="card-body">
                <div class="skill-tag" *ngFor="let skill of recommendation.suggestedSkills">{{ skill }}</div>
                <div class="empty-state text-muted" *ngIf="recommendation.suggestedSkills.length === 0">No additional skills suggested.</div>
              </div>
            </div>

            <!-- Recommended Technologies -->
            <div class="rec-card">
              <div class="card-header">
                <div class="icon-box bg-blue"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg></div>
                <h2>Recommended Technologies</h2>
              </div>
              <div class="card-body">
                <div class="skill-tag tech-tag" *ngFor="let tech of recommendation.recommendedTechnologies">{{ tech }}</div>
                <div class="empty-state text-muted" *ngIf="recommendation.recommendedTechnologies.length === 0">No specific technologies recommended.</div>
              </div>
            </div>
          </div>

          <!-- Right Column -->
          <div class="right-col">
            <div class="rec-card h-100">
              <div class="card-header border-bottom">
                <div class="icon-box bg-purple"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="13 2 13 9 20 9"></polyline></svg></div>
                <h2>Career Path Progression</h2>
              </div>
              <div class="card-body pt-3">
                <div class="timeline">
                  <div class="timeline-item" *ngFor="let step of recommendation.careerPathProgression; let i = index">
                    <div class="timeline-marker">{{ i + 1 }}</div>
                    <div class="timeline-content">
                      <h4>{{ step.step }}</h4>
                      <p>{{ step.description }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Footer -->
        <div class="action-footer">
          <div class="action-text">
            <h3>Turn these recommendations into an action plan</h3>
            <p>Our AI can generate a structured, month-by-month roadmap with resources to help you acquire these skills.</p>
          </div>
          <button class="btn-primary" (click)="generateRoadmap()" [disabled]="isGeneratingRoadmap">
            <span *ngIf="!isGeneratingRoadmap">Generate Roadmap From This →</span>
            <span *ngIf="isGeneratingRoadmap">Generating...</span>
          </button>
        </div>

      </div>
    </div>
  `,
  styles: [`
    :host { display: block; padding: 2rem; background: #FAFAFA; min-height: 100%; font-family: 'Inter', sans-serif; }
    .page-container { max-width: 1000px; margin: 0 auto; }
    
    .header { margin-bottom: 2rem; text-align: center; }
    .header h1 { font-size: 1.75rem; font-weight: 700; color: #111; margin-bottom: 0.5rem; letter-spacing: -0.02em; }
    .header p { color: #666; font-size: 0.95rem; }

    .loading-container, .error-container { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 50vh; text-align: center; }
    .spinner { width: 3rem; height: 3rem; border: 3px solid #FF5500; border-top-color: transparent; border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 1rem; }
    @keyframes spin { to { transform: rotate(360deg); } }

    .grid-layout { display: grid; grid-template-columns: 1fr 1.5fr; gap: 1.5rem; margin-bottom: 2rem; }
    .left-col { display: flex; flex-direction: column; gap: 1.5rem; }
    .h-100 { height: 100%; }

    .rec-card { background: #FFF; border-radius: 1rem; padding: 1.5rem; border: 1px solid rgba(0,0,0,0.05); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    .card-header { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem; }
    .border-bottom { border-bottom: 1px solid #E5E7EB; padding-bottom: 1rem; }
    .pt-3 { padding-top: 1rem; }
    
    .icon-box { width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; }
    .bg-orange { background: #FFF5F0; } .bg-blue { background: #EFF6FF; } .bg-purple { background: #F5F3FF; }
    
    .card-header h2 { font-size: 1.1rem; font-weight: 700; color: #111; margin: 0; }
    
    .skill-tag { display: inline-block; padding: 0.5rem 1rem; background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 999px; font-size: 0.85rem; font-weight: 600; color: #374151; margin-right: 0.5rem; margin-bottom: 0.5rem; }
    .tech-tag { background: #EFF6FF; border-color: #BFDBFE; color: #1E40AF; }

    /* Timeline */
    .timeline { position: relative; padding-left: 2rem; }
    .timeline::before { content: ''; position: absolute; left: 11px; top: 0; bottom: 0; width: 2px; background: #E5E7EB; }
    .timeline-item { position: relative; margin-bottom: 2rem; }
    .timeline-item:last-child { margin-bottom: 0; }
    .timeline-marker { position: absolute; left: -2rem; top: 0; width: 24px; height: 24px; border-radius: 50%; background: #FF5500; color: #FFF; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; border: 4px solid #FFF; box-shadow: 0 0 0 1px #FF5500; }
    .timeline-content h4 { font-size: 1rem; font-weight: 600; color: #111; margin-bottom: 0.25rem; }
    .timeline-content p { font-size: 0.9rem; color: #666; line-height: 1.5; }

    /* Footer CTA */
    .action-footer { background: #FFFBEB; border: 1px solid #FEF3C7; border-radius: 1rem; padding: 2rem; display: flex; justify-content: space-between; align-items: center; }
    .action-text h3 { font-size: 1.25rem; font-weight: 700; color: #92400E; margin-bottom: 0.25rem; }
    .action-text p { color: #B45309; font-size: 0.95rem; }
    
    .btn-primary { background: #FF5500; color: #FFF; padding: 0.85rem 1.5rem; border-radius: 0.5rem; font-weight: 600; border: none; cursor: pointer; transition: all 0.2s; white-space: nowrap; }
    .btn-primary:hover:not(:disabled) { background: #E64D00; transform: translateY(-1px); }
    .btn-primary:disabled { opacity: 0.7; cursor: not-allowed; }

    @media (max-width: 900px) {
      .grid-layout { grid-template-columns: 1fr; }
      .action-footer { flex-direction: column; gap: 1.5rem; text-align: center; }
    }
  `]
})
export class Recommendations implements OnInit {
  analysisId: string = '';
  targetRole: string = 'Software Developer';
  recommendation: Recommendation | null = null;
  
  isLoading = true;
  isGeneratingRoadmap = false;
  loadingMessage = 'Fetching recommendations...';
  errorMessage = '';

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private recommendationsService = inject(RecommendationsService);
  private cvService = inject(CvService);
  private roadmapService = inject(RoadmapService);

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.analysisId = params.get('analysisId') || '';
      if (this.analysisId) {
        this.fetchData();
      } else {
        this.isLoading = false;
        this.errorMessage = 'Analysis ID is missing.';
      }
    });
  }

  fetchData() {
    this.isLoading = true;
    
    // First, fetch the CV to get the targetRole
    this.cvService.getCVById(this.analysisId).subscribe({
      next: (cvRes) => {
        if (cvRes.success && cvRes.data?.analysis?.targetRole) {
          this.targetRole = cvRes.data.analysis.targetRole;
        }
        
        // Then fetch recommendations
        this.recommendationsService.getRecommendations(this.analysisId).subscribe({
          next: (res) => {
            this.isLoading = false;
            if (res.success && res.data) {
              this.recommendation = res.data;
            } else {
              this.errorMessage = res.message || 'Failed to load recommendations.';
            }
          },
          error: (err) => {
            this.isLoading = false;
            this.errorMessage = err.error?.message || 'Error loading recommendations.';
          }
        });
      },
      error: () => {
        // Fallback: still try to fetch recommendations even if CV fetch fails
        this.recommendationsService.getRecommendations(this.analysisId).subscribe({
          next: (res) => {
            this.isLoading = false;
            if (res.success && res.data) {
              this.recommendation = res.data;
            } else {
              this.errorMessage = 'Failed to load recommendations.';
            }
          }
        });
      }
    });
  }

  generateRoadmap() {
    this.isGeneratingRoadmap = true;
    this.isLoading = true;
    this.loadingMessage = 'AI is structuring your personalized learning roadmap. This may take 10-15 seconds...';

    this.roadmapService.generateRoadmap(this.analysisId, this.targetRole).subscribe({
      next: (res) => {
        if (res.success) {
          this.router.navigate(['/roadmap']);
        } else {
          this.isLoading = false;
          this.isGeneratingRoadmap = false;
          this.errorMessage = res.message || 'Failed to generate roadmap.';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.isGeneratingRoadmap = false;
        this.errorMessage = err.error?.message || 'Error generating roadmap.';
      }
    });
  }
}
