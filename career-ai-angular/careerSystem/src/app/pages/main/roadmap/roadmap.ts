import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RoadmapService } from '../../../services/roadmap.service';
import { AuthService } from '../../../services/auth.service';
import { Roadmap as RoadmapModel, RoadmapStep } from '../../../models/api.models';

@Component({
  selector: 'app-roadmap',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="page-container">
      
      <!-- Loading State -->
      <div class="loading-container" *ngIf="isLoading">
        <div class="spinner"></div>
        <p>Fetching your personalized roadmap...</p>
      </div>

      <!-- Error State -->
      <div class="error-container" *ngIf="errorMessage">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#E11D48" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
        <h3>Oops</h3>
        <p>{{ errorMessage }}</p>
        <a routerLink="/dashboard" class="btn-secondary mt-3">Return to Dashboard</a>
      </div>

      <div class="roadmap-wrapper" *ngIf="!isLoading && roadmap">
        
        <div class="roadmap-header">
          <div>
            <h1>Your Learning Roadmap</h1>
            <p>Target Role: <strong>{{ roadmap.targetRole }}</strong></p>
          </div>
          
          <div class="progress-box">
            <div class="pb-header">
              <span class="pb-label">Overall Completion</span>
              <span class="pb-val">{{ completionPercentage }}%</span>
            </div>
            <div class="progress-bg">
              <div class="progress-fill" [style.width.%]="completionPercentage"></div>
            </div>
            <div class="pb-footer">{{ completedSteps }} of {{ totalSteps }} steps completed</div>
          </div>
        </div>

        <div class="roadmap-timeline">
          
          <div class="timeline-step-card" *ngFor="let step of roadmap.steps; let i = index" [class.completed]="step.status === 'completed'" [class.in-progress]="step.status === 'in_progress'">
            
            <!-- Connector Line -->
            <div class="step-connector" *ngIf="i !== roadmap.steps.length - 1"></div>
            
            <div class="step-month-badge">Month {{ step.month }}</div>
            
            <div class="step-content">
              <div class="step-header">
                <h3>{{ step.title }}</h3>
                
                <!-- Status Control -->
                <div class="status-control">
                  <select [ngModel]="step.status === 'not_started' ? 'pending' : step.status" (ngModelChange)="updateStatus(step, $event)" [class]="'status-select ' + (step.status === 'not_started' ? 'pending' : step.status)">
                    <option value="pending">Not Started</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>
              
              <p class="step-description">{{ step.description }}</p>
              
              <!-- Resources -->
              <div class="resources-section" *ngIf="step.resources && step.resources.length > 0">
                <h4>Learning Resources</h4>
                <div class="resources-grid">
                  <ng-container *ngFor="let res of step.resources">
                    <a *ngIf="res.url && res.url !== 'null' && res.url !== ''" [href]="res.url" target="_blank" rel="noopener noreferrer" class="resource-pill linkable">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                      {{ res.title }}
                      <span class="res-type">{{ res.type }}</span>
                    </a>
                    
                    <div *ngIf="!res.url || res.url === 'null' || res.url === ''" class="resource-pill">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                      {{ res.title }}
                      <span class="res-type">{{ res.type }}</span>
                    </div>
                  </ng-container>
                </div>
              </div>
            </div>
            
          </div>
          
        </div>

      </div>
    </div>
  `,
  styles: [`
    :host { display: block; padding: 2rem; background: #FAFAFA; min-height: 100%; font-family: 'Inter', sans-serif; }
    .page-container { max-width: 900px; margin: 0 auto; }
    
    .loading-container, .error-container { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 50vh; text-align: center; }
    .spinner { width: 3rem; height: 3rem; border: 3px solid #FF5500; border-top-color: transparent; border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 1rem; }
    @keyframes spin { to { transform: rotate(360deg); } }
    
    .error-container h3 { margin-top: 1rem; font-size: 1.5rem; color: #111; }
    .error-container p { color: #666; margin-top: 0.5rem; }

    /* Header */
    .roadmap-header { background: #FFF; border-radius: 1rem; padding: 2rem; display: flex; justify-content: space-between; align-items: center; border: 1px solid rgba(0,0,0,0.05); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); margin-bottom: 3rem; }
    .roadmap-header h1 { font-size: 1.75rem; font-weight: 700; color: #111; margin-bottom: 0.25rem; letter-spacing: -0.02em; }
    .roadmap-header p { color: #666; font-size: 0.95rem; }
    .roadmap-header strong { color: #111; }

    /* Progress Box */
    .progress-box { background: #F9FAFB; padding: 1rem 1.5rem; border-radius: 0.75rem; min-width: 250px; border: 1px solid #E5E7EB; }
    .pb-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 0.5rem; }
    .pb-label { font-size: 0.85rem; font-weight: 600; color: #374151; }
    .pb-val { font-size: 1.25rem; font-weight: 800; color: #FF5500; line-height: 1; }
    .progress-bg { height: 8px; background: #E5E7EB; border-radius: 999px; overflow: hidden; margin-bottom: 0.5rem; }
    .progress-fill { height: 100%; background: #FF5500; border-radius: 999px; transition: width 0.5s ease-out; }
    .pb-footer { font-size: 0.75rem; color: #6B7280; font-weight: 500; }

    /* Timeline Stepper */
    .roadmap-timeline { position: relative; padding-left: 1rem; }
    
    .timeline-step-card { position: relative; display: flex; gap: 1.5rem; margin-bottom: 2rem; }
    .step-connector { position: absolute; left: 28px; top: 32px; bottom: -32px; width: 2px; background: #E5E7EB; z-index: 1; }
    .timeline-step-card.completed .step-connector { background: #10B981; }

    .step-month-badge { position: relative; z-index: 2; flex-shrink: 0; width: 60px; height: 60px; background: #FFF; border: 2px solid #E5E7EB; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; font-weight: 700; color: #6B7280; text-align: center; line-height: 1.1; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
    
    /* Status Styles applied to badge */
    .timeline-step-card.completed .step-month-badge { border-color: #10B981; background: #ECFDF5; color: #047857; }
    .timeline-step-card.in-progress .step-month-badge { border-color: #F59E0B; background: #FFFBEB; color: #B45309; }

    .step-content { flex: 1; background: #FFF; border-radius: 1rem; padding: 1.5rem; border: 1px solid rgba(0,0,0,0.05); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    
    .step-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem; }
    .step-header h3 { font-size: 1.1rem; font-weight: 700; color: #111; margin: 0; }
    
    .status-select { padding: 0.4rem 1.5rem 0.4rem 0.75rem; border-radius: 999px; font-size: 0.8rem; font-weight: 600; border: 1px solid transparent; appearance: none; background-image: url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2024%2024%20%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M7%2010L12%2015L17%2010%22%20stroke%3D%22%23666%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E'); background-repeat: no-repeat; background-position: right 0.25rem center; background-size: 1.2rem; cursor: pointer; }
    .status-select:focus { outline: none; }
    .status-select.pending { background-color: #F3F4F6; color: #4B5563; border-color: #D1D5DB; }
    .status-select.in_progress { background-color: #FFFBEB; color: #B45309; border-color: #FDE68A; }
    .status-select.completed { background-color: #ECFDF5; color: #047857; border-color: #A7F3D0; }

    .step-description { font-size: 0.95rem; color: #4B5563; line-height: 1.6; margin-bottom: 1.25rem; }

    /* Resources */
    .resources-section { border-top: 1px solid #E5E7EB; padding-top: 1.25rem; }
    .resources-section h4 { font-size: 0.85rem; font-weight: 600; color: #6B7280; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.75rem; }
    
    .resources-grid { display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .resource-pill { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.4rem 0.75rem; background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 0.5rem; font-size: 0.85rem; color: #374151; font-weight: 500; text-decoration: none; }
    .resource-pill.linkable { background: #FFF5F0; border-color: #FFEDD5; color: #C2410C; transition: all 0.2s; }
    .resource-pill.linkable:hover { background: #FFEDD5; transform: translateY(-1px); }
    .res-type { font-size: 0.7rem; padding: 0.15rem 0.35rem; background: rgba(0,0,0,0.05); border-radius: 4px; text-transform: capitalize; margin-left: 0.25rem; }

    @media (max-width: 768px) {
      .roadmap-header { flex-direction: column; align-items: flex-start; gap: 1.5rem; }
      .progress-box { width: 100%; }
      .timeline-step-card { flex-direction: column; gap: 0.75rem; }
      .step-month-badge { width: max-content; height: auto; padding: 0.35rem 1rem; border-radius: 999px; align-self: flex-start; }
      .step-connector { display: none; }
      .roadmap-timeline { padding-left: 0; }
    }
  `]
})
export class Roadmap implements OnInit {
  roadmap: RoadmapModel | null = null;
  isLoading = true;
  errorMessage = '';

  private roadmapService = inject(RoadmapService);
  private authService = inject(AuthService);

  get totalSteps(): number {
    return this.roadmap?.steps?.length || 0;
  }

  get completedSteps(): number {
    return this.roadmap?.steps?.filter((s: RoadmapStep) => s.status === 'completed').length || 0;
  }

  get completionPercentage(): number {
    if (this.totalSteps === 0) return 0;
    return Math.round((this.completedSteps / this.totalSteps) * 100);
  }

  ngOnInit() {
    this.fetchLatestRoadmap();
  }

  getUserId(): string {
    const user = this.authService.currentUser();
    if (user?.id) return user.id;
    if ((user as any)?._id) return (user as any)._id;
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.userId;
      } catch (e) {}
    }
    return '';
  }

  fetchLatestRoadmap() {
    const userId = this.getUserId();
    if (!userId) {
      this.isLoading = false;
      this.errorMessage = 'Please log in to view your roadmap.';
      return;
    }

    this.isLoading = true;
    this.roadmapService.getLatestRoadmap(userId).subscribe({
      next: (res) => {
        setTimeout(() => {
          this.isLoading = false;
          if (res.success && res.data) {
            this.roadmap = res.data;
            
            // Map frontend 'not_started' to backend 'pending' internally if needed, 
            // or just ensure UI renders it correctly since the API expects "pending" for patch but might return "not_started" or "pending".
            this.roadmap.steps.forEach(step => {
              if (step.status as any === 'not_started') {
                step.status = 'not_started' as any; // We handle pending/not_started in template
              }
            });
          } else {
            this.errorMessage = res.message || 'No roadmap found.';
          }
        });
      },
      error: (err) => {
        setTimeout(() => {
          this.isLoading = false;
          this.errorMessage = err.error?.message || 'Error fetching your roadmap. Please generate one first.';
        });
      }
    });
  }

  updateStatus(step: RoadmapStep, newStatus: string) {
    if (!this.roadmap || !this.roadmap._id) return;
    
    // Optimistic UI update
    const previousStatus = step.status;
    // The backend expects "pending", "in_progress", "completed"
    step.status = newStatus as any;
    
    this.roadmapService.updateStepStatus(this.roadmap._id, step._id, newStatus as any).subscribe({
      next: (res) => {
        if (!res.success) {
          step.status = previousStatus; // Rollback
        }
      },
      error: (err) => {
        step.status = previousStatus; // Rollback
        console.error('Error updating status:', err);
      }
    });
  }
}
