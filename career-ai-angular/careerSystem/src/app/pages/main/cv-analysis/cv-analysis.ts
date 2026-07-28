import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CvService } from '../../../services/cv.service';
import { CV } from '../../../models/api.models';

@Component({
  selector: 'app-cv-analysis',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-container">
      
      <!-- Loading State -->
      <div class="loading-container" *ngIf="isLoading">
        <div class="spinner"></div>
        <p>Loading your career intelligence report...</p>
      </div>

      <!-- Error State -->
      <div class="error-container" *ngIf="errorMessage">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#E11D48" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
        <h3>Analysis Not Found</h3>
        <p>{{ errorMessage }}</p>
        <a routerLink="/dashboard" class="btn-secondary mt-3">Return to Dashboard</a>
      </div>

      <!-- Analysis Results -->
      <div class="analysis-grid" *ngIf="!isLoading && cv?.analysis">
        
        <!-- TOP ROW: Score and Experience -->
        <div class="grid-row">
          
          <!-- Massive Score Card (Matches Reference Hierarchy) -->
          <div class="result-card score-card flex-2">
            <div class="card-header">
              <h2>Resume Score Match</h2>
              <span class="target-role-badge">Target: {{ cv!.analysis.targetRole }}</span>
            </div>
            
            <div class="score-display">
              <div class="score-circle" [class.excellent]="cv!.analysis.resumeScore >= 80" [class.good]="cv!.analysis.resumeScore >= 60 && cv!.analysis.resumeScore < 80" [class.needs-work]="cv!.analysis.resumeScore < 60">
                <svg viewBox="0 0 36 36" class="circular-chart">
                  <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path class="circle" [attr.stroke-dasharray]="cv!.analysis.resumeScore + ', 100'" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div class="score-text">
                  <span class="value">{{ cv!.analysis.resumeScore }}</span>
                  <span class="label">out of 100</span>
                </div>
              </div>

              <!-- Score Breakdown List -->
              <div class="score-breakdown">
                <h4>Score Breakdown</h4>
                <div class="breakdown-item">
                  <span class="bd-label">Skills Coverage</span>
                  <span class="bd-val">{{ cv!.analysis.scoreBreakdown?.skillsCoverage || 0 }}/100</span>
                </div>
                <div class="breakdown-item">
                  <span class="bd-label">Experience Level</span>
                  <span class="bd-val">{{ cv!.analysis.scoreBreakdown?.experienceLevel || 0 }}/100</span>
                </div>
                <div class="breakdown-item">
                  <span class="bd-label">Completeness</span>
                  <span class="bd-val">{{ cv!.analysis.scoreBreakdown?.completeness || 0 }}/100</span>
                </div>
                <div class="breakdown-item">
                  <span class="bd-label">Industry Relevance</span>
                  <span class="bd-val">{{ cv!.analysis.scoreBreakdown?.industryRelevance || 0 }}/100</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Experience Card -->
          <div class="result-card experience-card flex-1">
            <div class="card-header">
              <h2>Experience Level</h2>
            </div>
            <div class="exp-content">
              <div class="exp-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FF5500" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
              </div>
              <div class="exp-level text-orange">{{ cv!.analysis.experienceLevel | titlecase }} Level</div>
              <p class="exp-desc">Based on the complexity and scope of the achievements extracted from your resume, you operate at a {{ cv!.analysis.experienceLevel }} level capacity.</p>
            </div>
          </div>

        </div>

        <!-- MIDDLE ROW: Skills Identified -->
        <div class="result-card skills-card">
          <div class="card-header">
            <h2>Skills Profile</h2>
          </div>
          
          <div class="skills-sections">
            <!-- Technical Skills -->
            <div class="skill-group">
              <h4 class="text-blue">Technical Skills</h4>
              <div class="badges-container">
                <span class="badge badge-blue" *ngFor="let s of getTechnicalSkills()">{{ s.name }}</span>
                <span class="text-muted" *ngIf="getTechnicalSkills().length === 0">No technical skills detected.</span>
              </div>
            </div>

            <!-- Soft Skills -->
            <div class="skill-group">
              <h4 class="text-purple">Soft Skills</h4>
              <div class="badges-container">
                <span class="badge badge-purple" *ngFor="let s of getSoftSkills()">{{ s.name }}</span>
                <span class="text-muted" *ngIf="getSoftSkills().length === 0">No soft skills detected.</span>
              </div>
            </div>
          </div>
        </div>

        <!-- BOTTOM ROW: Missing Skills & CTAs -->
        <div class="result-card missing-skills-card">
          <div class="card-header border-bottom">
            <div class="flex-align">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E11D48" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
              <h2>Missing Critical Skills</h2>
            </div>
            <span class="critical-badge">High Priority for {{ cv!.analysis.targetRole }}</span>
          </div>
          
          <div class="missing-content">
            <p>To maximize your chances for this role, industry data suggests you are missing the following key skills:</p>
            <div class="badges-container mt-3">
              <span class="badge badge-red" *ngFor="let ms of cv!.analysis.missingSkills">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                {{ ms }}
              </span>
              <span class="text-muted" *ngIf="cv!.analysis.missingSkills?.length === 0">Great job! No major missing skills identified.</span>
            </div>
          </div>
        </div>

        <!-- Next Steps Action Bar -->
        <div class="action-bar">
          <div class="action-text">
            <h3>Ready to bridge the gap?</h3>
            <p>Generate a customized learning roadmap and actionable recommendations based on this analysis.</p>
          </div>
          <div class="action-buttons">
            <a [routerLink]="['/recommendations', cv!._id]" class="btn-secondary">View Recommendations</a>
            <a routerLink="/roadmap" class="btn-primary">Generate Roadmap →</a>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    :host { display: block; padding: 2rem; background: #FAFAFA; min-height: 100%; font-family: 'Inter', sans-serif; }
    .page-container { max-width: 1000px; margin: 0 auto; }
    
    .loading-container, .error-container { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 50vh; text-align: center; }
    .spinner { width: 3rem; height: 3rem; border: 3px solid #FF5500; border-top-color: transparent; border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 1rem; }
    @keyframes spin { to { transform: rotate(360deg); } }

    .error-container h3 { margin-top: 1rem; font-size: 1.5rem; color: #111; }
    .error-container p { color: #666; margin-top: 0.5rem; }

    .analysis-grid { display: flex; flex-direction: column; gap: 1.5rem; }
    .grid-row { display: flex; gap: 1.5rem; }
    .flex-1 { flex: 1; } .flex-2 { flex: 2; }

    .result-card { background: #FFF; border-radius: 1rem; padding: 1.5rem 2rem; border: 1px solid rgba(0,0,0,0.05); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .card-header h2 { font-size: 1.25rem; font-weight: 700; color: #111; margin: 0; }
    .border-bottom { border-bottom: 1px solid #E5E7EB; padding-bottom: 1rem; margin-bottom: 1.5rem; }
    .flex-align { display: flex; align-items: center; gap: 0.75rem; }

    .target-role-badge { background: #F3F4F6; color: #374151; padding: 0.35rem 0.75rem; border-radius: 999px; font-size: 0.8rem; font-weight: 600; }
    .critical-badge { background: #FFF1F2; color: #E11D48; padding: 0.35rem 0.75rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; }

    /* Score Chart Styling */
    .score-display { display: flex; align-items: center; gap: 3rem; }
    .score-circle { position: relative; width: 140px; height: 140px; }
    .circular-chart { display: block; margin: 0 auto; max-width: 100%; max-height: 250px; }
    .circle-bg { fill: none; stroke: #F3F4F6; stroke-width: 2.5; }
    .circle { fill: none; stroke-width: 2.5; stroke-linecap: round; transition: stroke-dasharray 1s ease-out; }
    .excellent .circle { stroke: #10B981; } .good .circle { stroke: #F59E0B; } .needs-work .circle { stroke: #E11D48; }
    
    .score-text { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; }
    .score-text .value { font-size: 2.5rem; font-weight: 800; color: #111; line-height: 1; }
    .score-text .label { font-size: 0.75rem; color: #666; font-weight: 500; margin-top: 0.2rem; }

    .score-breakdown { flex: 1; display: flex; flex-direction: column; gap: 0.75rem; }
    .score-breakdown h4 { font-size: 0.85rem; color: #666; font-weight: 600; margin-bottom: 0.25rem; text-transform: uppercase; letter-spacing: 0.05em; }
    .breakdown-item { display: flex; justify-content: space-between; align-items: center; padding-bottom: 0.5rem; border-bottom: 1px solid #F3F4F6; font-size: 0.95rem; }
    .bd-label { font-weight: 500; color: #333; }
    .bd-val { font-weight: 700; color: #111; }

    /* Experience */
    .exp-content { display: flex; flex-direction: column; align-items: center; text-align: center; margin-top: 1rem; }
    .exp-icon { width: 64px; height: 64px; background: #FFF5F0; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 1rem; }
    .exp-level { font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem; }
    .text-orange { color: #FF5500; }
    .exp-desc { color: #666; font-size: 0.95rem; line-height: 1.6; }

    /* Skills */
    .skills-sections { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
    .skill-group h4 { font-size: 0.95rem; font-weight: 700; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem; }
    .skill-group h4::before { content: ''; display: block; width: 8px; height: 8px; border-radius: 50%; }
    .text-blue::before { background: #3B82F6; } .text-purple::before { background: #8B5CF6; }
    
    .badges-container { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .badge { padding: 0.4rem 0.8rem; border-radius: 0.5rem; font-size: 0.85rem; font-weight: 600; display: inline-flex; align-items: center; gap: 0.35rem; }
    .badge-blue { background: #EFF6FF; color: #2563EB; border: 1px solid #BFDBFE; }
    .badge-purple { background: #F5F3FF; color: #7C3AED; border: 1px solid #DDD6FE; }
    .badge-red { background: #FFF1F2; color: #E11D48; border: 1px solid #FECDD3; }

    .missing-skills-card { border: 2px solid #FECDD3; background: #FFF; }
    .missing-content p { color: #374151; margin-bottom: 1rem; font-size: 0.95rem; }

    /* Action Bar */
    .action-bar { background: #111; color: #FFF; border-radius: 1rem; padding: 2rem; display: flex; justify-content: space-between; align-items: center; }
    .action-text h3 { font-size: 1.25rem; font-weight: 700; margin-bottom: 0.4rem; }
    .action-text p { color: #9CA3AF; font-size: 0.95rem; max-width: 400px; }
    .action-buttons { display: flex; gap: 1rem; }
    
    .btn-primary { background: #FF5500; color: #FFF; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; text-decoration: none; transition: all 0.2s; border: none; cursor: pointer; }
    .btn-primary:hover { background: #E64D00; transform: translateY(-1px); }
    
    .btn-secondary { background: rgba(255,255,255,0.1); color: #FFF; border: 1px solid rgba(255,255,255,0.2); padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; text-decoration: none; transition: all 0.2s; }
    .btn-secondary:hover { background: rgba(255,255,255,0.2); }

    .mt-3 { margin-top: 1rem; }
    .text-muted { color: #9CA3AF; font-size: 0.9rem; }

    @media (max-width: 900px) {
      .grid-row { flex-direction: column; }
      .score-display { flex-direction: column; gap: 2rem; }
      .skills-sections { grid-template-columns: 1fr; }
      .action-bar { flex-direction: column; gap: 1.5rem; text-align: center; }
      .action-buttons { flex-direction: column; width: 100%; }
      .action-buttons a { text-align: center; }
    }
  `]
})
export class CvAnalysis implements OnInit {
  cv: CV | null = null;
  isLoading = true;
  errorMessage = '';

  private route = inject(ActivatedRoute);
  private cvService = inject(CvService);

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const cvId = params.get('id');
      if (cvId) {
        this.fetchAnalysis(cvId);
      } else {
        this.isLoading = false;
        this.errorMessage = 'Analysis ID is missing.';
      }
    });
  }

  fetchAnalysis(cvId: string) {
    this.isLoading = true;
    this.cvService.getCVById(cvId).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success && res.data) {
          this.cv = res.data;
          if (!this.cv.analysis) {
            this.errorMessage = 'This CV has not been analyzed yet.';
          }
        } else {
          this.errorMessage = res.message || 'Failed to load analysis.';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Could not load analysis details.';
      }
    });
  }

  getTechnicalSkills() {
    return this.cv?.analysis?.extractedSkills?.filter((s: any) => s.category === 'technical') || [];
  }

  getSoftSkills() {
    return this.cv?.analysis?.extractedSkills?.filter((s: any) => s.category === 'soft') || [];
  }
}
