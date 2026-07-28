import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SkillsService } from '../../../services/skills.service';
import { AuthService } from '../../../services/auth.service';
import { SkillProgress } from '../../../models/api.models';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="header">
        <h1>Skill Tracker</h1>
        <p>Monitor your progress on the critical skills identified by your AI roadmap.</p>
      </div>

      <!-- Add New Skill Form -->
      <div class="add-skill-card">
        <div class="input-group">
          <input type="text" [(ngModel)]="newSkillName" placeholder="e.g. React.js, Public Speaking, System Design..." (keyup.enter)="addSkill()">
          <button class="btn-primary" (click)="addSkill()" [disabled]="!newSkillName.trim() || isAdding">
            {{ isAdding ? 'Adding...' : 'Add Skill' }}
          </button>
        </div>
        <p class="error-msg" *ngIf="addError">{{ addError }}</p>
      </div>

      <div class="loading-container" *ngIf="isLoading">
        <div class="spinner"></div>
      </div>

      <div class="kanban-board" *ngIf="!isLoading">
        
        <!-- Not Started Column -->
        <div class="kanban-col">
          <div class="col-header border-gray">
            <h3>Not Started <span class="count">{{ getSkillsByStatus('not_started').length }}</span></h3>
          </div>
          <div class="skill-cards-container">
            <div class="skill-card" *ngFor="let skill of getSkillsByStatus('not_started')">
              <div class="card-content">
                <h4>{{ skill.skill }}</h4>
                <p class="date-text" *ngIf="skill.updatedAt">Added {{ skill.updatedAt | date:'mediumDate' }}</p>
              </div>
              <div class="card-actions">
                <button class="action-btn text-orange" (click)="updateStatus(skill, 'in_progress')" title="Start Learning">▶ Start</button>
                <button class="action-btn text-red" (click)="deleteSkill(skill._id)" title="Remove">✕</button>
              </div>
            </div>
            <div class="empty-state" *ngIf="getSkillsByStatus('not_started').length === 0">No skills here.</div>
          </div>
        </div>

        <!-- In Progress Column -->
        <div class="kanban-col">
          <div class="col-header border-orange">
            <h3>In Progress <span class="count">{{ getSkillsByStatus('in_progress').length }}</span></h3>
          </div>
          <div class="skill-cards-container">
            <div class="skill-card in-progress-card" *ngFor="let skill of getSkillsByStatus('in_progress')">
              <div class="card-content">
                <h4>{{ skill.skill }}</h4>
                <p class="date-text" *ngIf="skill.updatedAt">Started {{ skill.updatedAt | date:'mediumDate' }}</p>
              </div>
              <div class="card-actions">
                <button class="action-btn text-gray" (click)="updateStatus(skill, 'not_started')" title="Move Back">◄</button>
                <button class="action-btn text-green" (click)="updateStatus(skill, 'completed')" title="Mark Completed">✔ Done</button>
              </div>
            </div>
            <div class="empty-state" *ngIf="getSkillsByStatus('in_progress').length === 0">No skills currently in progress.</div>
          </div>
        </div>

        <!-- Completed Column -->
        <div class="kanban-col">
          <div class="col-header border-green">
            <h3>Completed <span class="count">{{ getSkillsByStatus('completed').length }}</span></h3>
          </div>
          <div class="skill-cards-container">
            <div class="skill-card completed-card" *ngFor="let skill of getSkillsByStatus('completed')">
              <div class="card-content">
                <h4 class="line-through">{{ skill.skill }}</h4>
                <p class="date-text text-green" *ngIf="skill.updatedAt">Completed {{ skill.updatedAt | date:'mediumDate' }}</p>
              </div>
              <div class="card-actions">
                <button class="action-btn text-gray" (click)="updateStatus(skill, 'in_progress')" title="Mark Incomplete">◄ Revert</button>
              </div>
            </div>
            <div class="empty-state" *ngIf="getSkillsByStatus('completed').length === 0">No completed skills yet.</div>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    :host { display: block; padding: 2rem; background: #FAFAFA; min-height: 100%; font-family: 'Inter', sans-serif; }
    .page-container { max-width: 1100px; margin: 0 auto; }
    
    .header { margin-bottom: 2rem; }
    .header h1 { font-size: 1.75rem; font-weight: 700; color: #111; margin-bottom: 0.5rem; letter-spacing: -0.02em; }
    .header p { color: #666; font-size: 0.95rem; }

    .spinner { width: 2rem; height: 2rem; border: 3px solid #FF5500; border-top-color: transparent; border-radius: 50%; animation: spin 1s linear infinite; margin: 2rem auto; }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* Add Skill */
    .add-skill-card { background: #FFF; padding: 1.5rem; border-radius: 1rem; border: 1px solid rgba(0,0,0,0.05); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); margin-bottom: 2rem; }
    .input-group { display: flex; gap: 1rem; }
    .input-group input { flex: 1; padding: 0.75rem 1rem; border: 1px solid #E5E7EB; border-radius: 0.5rem; font-size: 0.95rem; font-family: inherit; }
    .input-group input:focus { outline: none; border-color: #FF5500; box-shadow: 0 0 0 3px rgba(255,85,0,0.1); }
    .btn-primary { background: #FF5500; color: #FFF; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; border: none; cursor: pointer; white-space: nowrap; transition: all 0.2s; }
    .btn-primary:hover:not(:disabled) { background: #E64D00; transform: translateY(-1px); }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .error-msg { color: #E11D48; font-size: 0.85rem; margin-top: 0.5rem; }

    /* Kanban Board */
    .kanban-board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
    
    .kanban-col { background: #F9FAFB; border-radius: 1rem; padding: 1rem; display: flex; flex-direction: column; gap: 1rem; min-height: 400px; }
    
    .col-header { padding-bottom: 0.75rem; margin-bottom: 0.5rem; }
    .border-gray { border-bottom: 3px solid #D1D5DB; }
    .border-orange { border-bottom: 3px solid #F59E0B; }
    .border-green { border-bottom: 3px solid #10B981; }
    
    .col-header h3 { font-size: 1rem; font-weight: 700; color: #111; margin: 0; display: flex; justify-content: space-between; align-items: center; }
    .count { background: #E5E7EB; color: #4B5563; padding: 0.1rem 0.5rem; border-radius: 999px; font-size: 0.8rem; font-weight: 600; }

    .skill-cards-container { display: flex; flex-direction: column; gap: 0.75rem; }
    
    .skill-card { background: #FFF; border-radius: 0.75rem; padding: 1rem; border: 1px solid rgba(0,0,0,0.05); box-shadow: 0 1px 3px rgba(0,0,0,0.05); display: flex; flex-direction: column; gap: 0.75rem; transition: transform 0.2s; }
    .skill-card:hover { transform: translateY(-2px); box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
    
    .in-progress-card { border-left: 4px solid #F59E0B; }
    .completed-card { border-left: 4px solid #10B981; opacity: 0.8; }
    
    .card-content h4 { font-size: 0.95rem; font-weight: 600; color: #111; margin: 0 0 0.25rem 0; }
    .card-content .date-text { font-size: 0.75rem; color: #6B7280; margin: 0; }
    .line-through { text-decoration: line-through; color: #6B7280 !important; }
    
    .card-actions { display: flex; justify-content: flex-end; gap: 0.5rem; border-top: 1px solid #F3F4F6; padding-top: 0.75rem; }
    .action-btn { background: none; border: none; font-size: 0.8rem; font-weight: 600; cursor: pointer; padding: 0.25rem 0.5rem; border-radius: 0.25rem; transition: background 0.2s; }
    .action-btn:hover { background: #F3F4F6; }
    
    .text-orange { color: #D97706; } .text-green { color: #047857; } .text-red { color: #DC2626; } .text-gray { color: #6B7280; }
    
    .empty-state { text-align: center; padding: 2rem 1rem; font-size: 0.85rem; color: #9CA3AF; border: 1px dashed #D1D5DB; border-radius: 0.75rem; }

    @media (max-width: 900px) {
      .kanban-board { grid-template-columns: 1fr; }
      .kanban-col { min-height: auto; }
    }
  `]
})
export class Skills implements OnInit {
  skills: SkillProgress[] = [];
  isLoading = true;
  
  newSkillName = '';
  isAdding = false;
  addError = '';

  private skillsService = inject(SkillsService);
  private authService = inject(AuthService);

  ngOnInit() {
    this.fetchSkills();
  }

  getUserId(): string {
    const user = this.authService.currentUser();
    if (user?.id) return user.id;
    if ((user as any)?._id) return (user as any)._id;
    const token = localStorage.getItem('token');
    if (token) return JSON.parse(atob(token.split('.')[1])).userId;
    return '';
  }

  fetchSkills() {
    const userId = this.getUserId();
    if (!userId) return;

    this.isLoading = true;
    this.skillsService.getSkills(userId).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success && res.data) {
          this.skills = res.data;
        }
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  getSkillsByStatus(status: string) {
    return this.skills.filter(s => s.status === status);
  }

  addSkill() {
    if (!this.newSkillName.trim()) return;
    
    this.isAdding = true;
    this.addError = '';
    
    this.skillsService.upsertSkill(this.newSkillName.trim(), 'not_started').subscribe({
      next: (res) => {
        this.isAdding = false;
        if (res.success && res.data) {
          this.newSkillName = '';
          this.fetchSkills();
        } else {
          this.addError = res.message || 'Failed to add skill.';
        }
      },
      error: (err) => {
        this.isAdding = false;
        this.addError = err.error?.message || 'Error adding skill.';
      }
    });
  }

  updateStatus(skill: SkillProgress, newStatus: string) {
    // Optimistic UI update
    const previousStatus = skill.status;
    skill.status = newStatus as any;
    
    this.skillsService.upsertSkill(skill.skill, newStatus).subscribe({
      next: (res) => {
        if (!res.success) {
          skill.status = previousStatus; // rollback
        }
      },
      error: () => {
        skill.status = previousStatus; // rollback
      }
    });
  }

  deleteSkill(skillId: string) {
    if (!confirm('Remove this skill from your tracker?')) return;
    
    this.skillsService.deleteSkill(skillId).subscribe({
      next: (res) => {
        if (res.success) {
          this.skills = this.skills.filter(s => s._id !== skillId);
        }
      }
    });
  }
}
