import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HistoryService } from '../../../services/history.service';
import { AuthService } from '../../../services/auth.service';
import { Analysis } from '../../../models/api.models';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-container">
      <div class="header">
        <h1>Analysis History</h1>
        <p>Review your past resume analyses and track your progress over time.</p>
      </div>

      <!-- Loading State -->
      <div class="loading-container" *ngIf="isLoading && !history.length">
        <div class="spinner"></div>
      </div>

      <!-- Error State -->
      <div class="error-container" *ngIf="errorMessage">
        <p class="text-red">{{ errorMessage }}</p>
      </div>

      <!-- Compare Action Bar -->
      <div class="compare-bar" *ngIf="selectedForCompare.length > 0">
        <span class="compare-text">{{ selectedForCompare.length }} selected for comparison. (Select exactly 2)</span>
        <button class="btn-primary" [disabled]="selectedForCompare.length !== 2 || isComparing" (click)="compareSelected()">
          {{ isComparing ? 'Comparing...' : 'Compare Selected' }}
        </button>
      </div>

      <!-- History List -->
      <div class="history-list" *ngIf="!isLoading || history.length">
        <div class="history-card" *ngFor="let item of history">
          <div class="card-left">
            <input type="checkbox" class="compare-checkbox" 
                   [checked]="isSelected(item._id)"
                   (change)="toggleSelection(item._id, $event)">
            
            <div class="date-badge">
              <span class="month">{{ item.createdAt | date:'MMM' }}</span>
              <span class="day">{{ item.createdAt | date:'dd' }}</span>
            </div>
            
            <div class="info">
              <h3>Target: {{ item.targetRole || 'Not specified' }}</h3>
              <p>Experience: <strong>{{ item.experienceLevel | titlecase }}</strong></p>
            </div>
          </div>
          
          <div class="card-right">
            <div class="score-display">
              <span class="score-val" [class.high]="item.resumeScore >= 80" [class.med]="item.resumeScore >= 60 && item.resumeScore < 80" [class.low]="item.resumeScore < 60">{{ item.resumeScore }}</span>
              <span class="score-lbl">Score</span>
            </div>
            
            <div class="actions">
              <a [routerLink]="['/cv/analysis', item._id]" class="btn-icon view-btn" title="View Report">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </a>
              <button class="btn-icon delete-btn" (click)="confirmDelete(item._id)" title="Delete">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </div>
          </div>
        </div>

        <div class="empty-state" *ngIf="history.length === 0">
          <p>No history found.</p>
        </div>
      </div>

      <!-- Pagination -->
      <div class="pagination" *ngIf="totalPages > 1">
        <button (click)="changePage(currentPage - 1)" [disabled]="currentPage === 1">Previous</button>
        <span>Page {{ currentPage }} of {{ totalPages }}</span>
        <button (click)="changePage(currentPage + 1)" [disabled]="currentPage === totalPages">Next</button>
      </div>

      <!-- Compare Modal / Result -->
      <div class="compare-modal-backdrop" *ngIf="compareResult" (click)="closeCompare()">
        <div class="compare-modal" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Comparison Results</h2>
            <button class="close-btn" (click)="closeCompare()">&times;</button>
          </div>
          <div class="modal-body">
            <!-- Score Diff -->
            <div class="diff-section">
              <h3>Resume Score</h3>
              <div class="diff-val">
                <span class="old-score">{{ compareResult.analysisA.resumeScore }}</span>
                <span class="arrow">→</span>
                <span class="new-score">{{ compareResult.analysisB.resumeScore }}</span>
                
                <span class="delta" [class.positive]="compareResult.scoreDelta > 0" [class.negative]="compareResult.scoreDelta < 0" [class.neutral]="compareResult.scoreDelta === 0">
                  {{ compareResult.scoreDelta > 0 ? '+' : '' }}{{ compareResult.scoreDelta }}
                </span>
              </div>
            </div>

            <!-- Experience Diff -->
            <div class="diff-section" *ngIf="compareResult.analysisA.experienceLevel !== compareResult.analysisB.experienceLevel">
              <h3>Experience Level</h3>
              <p>Changed from <strong>{{ compareResult.analysisA.experienceLevel | titlecase }}</strong> to <strong>{{ compareResult.analysisB.experienceLevel | titlecase }}</strong>.</p>
            </div>

            <!-- Skills Diff -->
            <div class="diff-section">
              <h3>Skills Detected</h3>
              
              <div class="skills-diff-grid">
                <div class="diff-col gained">
                  <h4>Gained/Added ({{ compareResult.skillsGained.length }})</h4>
                  <div class="badge-list">
                    <span class="badge badge-green" *ngFor="let s of compareResult.skillsGained">+ {{ s }}</span>
                    <span class="text-muted" *ngIf="compareResult.skillsGained.length === 0">None</span>
                  </div>
                </div>
                
                <div class="diff-col lost">
                  <h4>Lost/Removed ({{ compareResult.skillsLost.length }})</h4>
                  <div class="badge-list">
                    <span class="badge badge-red" *ngFor="let s of compareResult.skillsLost">- {{ s }}</span>
                    <span class="text-muted" *ngIf="compareResult.skillsLost.length === 0">None</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Delete Confirmation Modal -->
      <div class="compare-modal-backdrop" *ngIf="itemToDelete" (click)="cancelDelete()">
        <div class="compare-modal small-modal" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Delete Analysis?</h2>
          </div>
          <div class="modal-body">
            <p>Are you sure you want to delete this analysis? This action cannot be undone.</p>
            <div class="modal-actions">
              <button class="btn-secondary" (click)="cancelDelete()">Cancel</button>
              <button class="btn-danger" (click)="executeDelete()">Yes, Delete</button>
            </div>
          </div>
        </div>
      </div>

    </div>
  `,
  styles: [`
    :host { display: block; padding: 2rem; background: #FAFAFA; min-height: 100%; font-family: 'Inter', sans-serif; }
    .page-container { max-width: 800px; margin: 0 auto; }
    
    .header { margin-bottom: 2rem; }
    .header h1 { font-size: 1.75rem; font-weight: 700; color: #111; margin-bottom: 0.5rem; letter-spacing: -0.02em; }
    .header p { color: #666; font-size: 0.95rem; }

    .spinner { width: 2rem; height: 2rem; border: 3px solid #FF5500; border-top-color: transparent; border-radius: 50%; animation: spin 1s linear infinite; margin: 2rem auto; }
    @keyframes spin { to { transform: rotate(360deg); } }

    .text-red { color: #E11D48; }

    .compare-bar { background: #FFF; padding: 1rem 1.5rem; border-radius: 0.75rem; border: 1px solid #E5E7EB; margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    .compare-text { font-size: 0.9rem; font-weight: 500; color: #374151; }
    .btn-primary { background: #FF5500; color: #FFF; padding: 0.5rem 1rem; border-radius: 0.5rem; font-weight: 600; border: none; cursor: pointer; transition: all 0.2s; }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }

    .history-list { display: flex; flex-direction: column; gap: 1rem; }
    .history-card { background: #FFF; border-radius: 1rem; padding: 1.5rem; display: flex; justify-content: space-between; align-items: center; border: 1px solid rgba(0,0,0,0.05); box-shadow: 0 2px 4px rgba(0,0,0,0.02); transition: transform 0.2s; }
    .history-card:hover { transform: translateY(-2px); box-shadow: 0 4px 8px rgba(0,0,0,0.04); }
    
    .card-left { display: flex; align-items: center; gap: 1.5rem; }
    .compare-checkbox { width: 1.2rem; height: 1.2rem; cursor: pointer; accent-color: #FF5500; }
    
    .date-badge { background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 0.5rem; width: 60px; height: 60px; display: flex; flex-direction: column; justify-content: center; align-items: center; }
    .date-badge .month { font-size: 0.75rem; font-weight: 700; color: #EF4444; text-transform: uppercase; }
    .date-badge .day { font-size: 1.25rem; font-weight: 800; color: #111; line-height: 1; margin-top: 0.1rem; }
    
    .info h3 { font-size: 1.1rem; font-weight: 700; color: #111; margin-bottom: 0.2rem; }
    .info p { font-size: 0.85rem; color: #6B7280; }
    .info strong { color: #374151; }

    .card-right { display: flex; align-items: center; gap: 2rem; }
    
    .score-display { display: flex; flex-direction: column; align-items: center; }
    .score-val { font-size: 1.5rem; font-weight: 800; line-height: 1; }
    .score-val.high { color: #10B981; } .score-val.med { color: #F59E0B; } .score-val.low { color: #E11D48; }
    .score-lbl { font-size: 0.75rem; color: #6B7280; font-weight: 600; text-transform: uppercase; margin-top: 0.2rem; }

    .actions { display: flex; gap: 0.5rem; }
    .btn-icon { background: #F9FAFB; border: 1px solid #E5E7EB; color: #4B5563; width: 36px; height: 36px; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; text-decoration: none; }
    .btn-icon:hover { background: #F3F4F6; color: #111; }
    .delete-btn:hover { background: #FFF1F2; border-color: #FECDD3; color: #E11D48; }

    .pagination { display: flex; justify-content: center; align-items: center; gap: 1rem; margin-top: 2rem; }
    .pagination button { padding: 0.5rem 1rem; border: 1px solid #E5E7EB; background: #FFF; border-radius: 0.5rem; font-size: 0.85rem; font-weight: 600; cursor: pointer; }
    .pagination button:disabled { opacity: 0.5; cursor: not-allowed; }
    .pagination span { font-size: 0.9rem; font-weight: 500; color: #6B7280; }

    /* Modal */
    .compare-modal-backdrop { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 100; backdrop-filter: blur(2px); }
    .compare-modal { background: #FFF; border-radius: 1rem; width: 90%; max-width: 600px; max-height: 90vh; overflow-y: auto; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1); }
    .small-modal { max-width: 400px; }
    .modal-header { display: flex; justify-content: space-between; align-items: center; padding: 1.5rem; border-bottom: 1px solid #E5E7EB; }
    .modal-header h2 { font-size: 1.25rem; font-weight: 700; color: #111; margin: 0; }
    .close-btn { background: none; border: none; font-size: 1.5rem; color: #6B7280; cursor: pointer; }
    
    .modal-body { padding: 1.5rem; }
    .diff-section { margin-bottom: 2rem; }
    .diff-section:last-child { margin-bottom: 0; }
    .diff-section h3 { font-size: 1rem; font-weight: 600; color: #374151; border-bottom: 1px solid #E5E7EB; padding-bottom: 0.5rem; margin-bottom: 1rem; }
    
    .diff-val { display: flex; align-items: center; gap: 1rem; font-size: 1.5rem; font-weight: 700; }
    .old-score { color: #6B7280; text-decoration: line-through; }
    .new-score { color: #111; }
    .arrow { color: #9CA3AF; }
    .delta { padding: 0.2rem 0.6rem; border-radius: 999px; font-size: 1rem; }
    .delta.positive { background: #D1FAE5; color: #065F46; }
    .delta.negative { background: #FEE2E2; color: #991B1B; }
    .delta.neutral { background: #F3F4F6; color: #374151; }

    .skills-diff-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    .diff-col h4 { font-size: 0.85rem; font-weight: 600; margin-bottom: 0.75rem; color: #4B5563; }
    .badge-list { display: flex; flex-direction: column; gap: 0.5rem; }
    .badge { padding: 0.4rem 0.75rem; border-radius: 0.5rem; font-size: 0.85rem; font-weight: 500; }
    .badge-green { background: #ECFDF5; color: #047857; border: 1px solid #A7F3D0; }
    .badge-red { background: #FEF2F2; color: #B91C1C; border: 1px solid #FECACA; }
    
    .modal-actions { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 2rem; }
    .btn-secondary { background: #FFF; border: 1px solid #D1D5DB; padding: 0.5rem 1rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; }
    .btn-danger { background: #EF4444; color: #FFF; border: none; padding: 0.5rem 1rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; }
    
    @media (max-width: 600px) {
      .history-card { flex-direction: column; align-items: flex-start; gap: 1rem; }
      .card-right { width: 100%; justify-content: space-between; padding-top: 1rem; border-top: 1px solid #E5E7EB; }
      .skills-diff-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class History implements OnInit {
  history: Analysis[] = [];
  currentPage = 1;
  totalPages = 1;
  isLoading = true;
  errorMessage = '';

  selectedForCompare: string[] = [];
  isComparing = false;
  compareResult: any = null;

  itemToDelete: string | null = null;

  private historyService = inject(HistoryService);
  private authService = inject(AuthService);

  ngOnInit() {
    this.fetchHistory();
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

  fetchHistory() {
    const userId = this.getUserId();
    if (!userId) {
      this.isLoading = false;
      this.errorMessage = 'User not logged in.';
      return;
    }

    this.isLoading = true;
    this.historyService.getHistory(userId, this.currentPage, 10).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success && res.data) {
          this.history = res.data as unknown as Analysis[];
          // @ts-ignore if pagination object exists on PaginatedResponse
          this.totalPages = (res as any).pagination?.totalPages || 1;
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Failed to load history.';
      }
    });
  }

  changePage(page: number) {
    this.currentPage = page;
    this.selectedForCompare = [];
    this.fetchHistory();
  }

  isSelected(id: string): boolean {
    return this.selectedForCompare.includes(id);
  }

  toggleSelection(id: string, event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    if (isChecked) {
      if (this.selectedForCompare.length < 2) {
        this.selectedForCompare.push(id);
      } else {
        // Uncheck if we already have 2
        (event.target as HTMLInputElement).checked = false;
      }
    } else {
      this.selectedForCompare = this.selectedForCompare.filter(i => i !== id);
    }
  }

  compareSelected() {
    if (this.selectedForCompare.length !== 2) return;
    this.isComparing = true;
    
    // Sort oldest to newest usually for diff, assuming history is newest-first, 
    // so selectedForCompare[1] is older if clicked top to bottom. Let's just send them.
    const [idA, idB] = this.selectedForCompare;
    
    this.historyService.compareHistory(idB, idA).subscribe({
      next: (res) => {
        this.isComparing = false;
        if (res.success && res.data) {
          this.compareResult = res.data;
        } else {
          this.errorMessage = 'Comparison failed.';
        }
      },
      error: (err) => {
        this.isComparing = false;
        this.errorMessage = err.error?.message || 'Comparison failed.';
      }
    });
  }

  closeCompare() {
    this.compareResult = null;
  }

  confirmDelete(id: string) {
    this.itemToDelete = id;
  }

  cancelDelete() {
    this.itemToDelete = null;
  }

  executeDelete() {
    if (!this.itemToDelete) return;
    const id = this.itemToDelete;
    
    this.historyService.deleteHistory(id).subscribe({
      next: (res) => {
        this.itemToDelete = null;
        this.fetchHistory(); // refresh list
      },
      error: (err) => {
        this.itemToDelete = null;
        alert(err.error?.message || 'Failed to delete.');
      }
    });
  }
}
