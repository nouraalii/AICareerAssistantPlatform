import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DashboardService } from '../../../services/dashboard.service';
import { AuthService } from '../../../services/auth.service';
import { DashboardStats } from '../../../models/api.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard-page">
      <div class="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's an overview of your career progression.</p>
      </div>

      <!-- Loading Skeleton -->
      <div class="skeleton-grid" *ngIf="isLoading">
        <div class="skeleton-card header-skeleton"></div>
        <div class="skeleton-card wide-skeleton"></div>
        <div class="skeleton-card box-skeleton"></div>
        <div class="skeleton-card box-skeleton"></div>
      </div>

      <!-- Empty State -->
      <div class="empty-state-card" *ngIf="!isLoading && (!stats || stats.resumeScoreHistory.length === 0)">
        <div class="empty-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#FF5500" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>
        </div>
        <h2>Let's build your career plan</h2>
        <p>You haven't analyzed a resume yet. Upload your CV to get AI-driven insights, skill gap analysis, and a personalized roadmap.</p>
        <a routerLink="/cv/upload" class="btn-primary mt-3">Upload CV to Start</a>
      </div>

      <!-- Dashboard Content -->
      <div class="dashboard-grid" *ngIf="!isLoading && stats && stats.resumeScoreHistory.length > 0">
        
        <!-- Score Trend (Main Area) -->
        <div class="dash-card score-trend-card">
          <div class="card-header">
            <h3>Resume Score Trend</h3>
            <span class="card-tag">Last {{ stats.resumeScoreHistory.length }} Analyses</span>
          </div>
          
          <div class="chart-container">
            <svg class="trend-chart" viewBox="0 0 400 120" preserveAspectRatio="none">
              <!-- Gradient Def -->
              <defs>
                <linearGradient id="scoreGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stop-color="rgba(255, 85, 0, 0.2)" />
                  <stop offset="100%" stop-color="rgba(255, 85, 0, 0)" />
                </linearGradient>
              </defs>
              
              <!-- Dynamic Path Generation -->
              <path [attr.d]="getAreaPath()" fill="url(#scoreGradient)" />
              <polyline [attr.points]="getLinePoints()" fill="none" stroke="#FF5500" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
              
              <!-- Data Points -->
              <circle *ngFor="let pt of getChartPoints()" [attr.cx]="pt.x" [attr.cy]="pt.y" r="4" fill="#FFF" stroke="#FF5500" stroke-width="2" />
            </svg>
          </div>
          
          <div class="current-score-footer">
            <div class="score-val">{{ stats.resumeScoreHistory[stats.resumeScoreHistory.length - 1].score }}</div>
            <div class="score-lbl">Current Score</div>
          </div>
        </div>

        <!-- Right Column: Status & Experience -->
        <div class="dash-card compact-card">
          <div class="card-header">
            <h3>Experience Level</h3>
          </div>
          <div class="level-display">
            <div class="level-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
            </div>
            <div class="level-text">
              <span class="l-val">{{ stats.currentExperienceLevel | titlecase }}</span>
              <span class="l-lbl">Assessed by AI</span>
            </div>
          </div>
        </div>

        <!-- Roadmap Progress -->
        <div class="dash-card compact-card">
          <div class="card-header">
            <h3>Roadmap Progress</h3>
          </div>
          <div class="progress-display">
            <div class="p-header">
              <span class="p-val">{{ stats.roadmapProgress.percentage }}%</span>
              <span class="p-count">{{ stats.roadmapProgress.completedSteps }} / {{ stats.roadmapProgress.totalSteps }} steps</span>
            </div>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" [style.width.%]="stats.roadmapProgress.percentage"></div>
            </div>
          </div>
        </div>

        <!-- Skills Overview -->
        <div class="dash-card skills-card">
          <div class="card-header">
            <h3>Skills Tracking Overview</h3>
          </div>
          
          <div class="skills-grid">
            <!-- Category Counts -->
            <div class="skill-stat-box">
              <div class="ss-val text-blue">{{ stats.skillsOverview.byCategory.technical }}</div>
              <div class="ss-lbl">Technical Skills</div>
            </div>
            <div class="skill-stat-box">
              <div class="ss-val text-purple">{{ stats.skillsOverview.byCategory.soft }}</div>
              <div class="ss-lbl">Soft Skills</div>
            </div>

            <!-- Status Breakdown -->
            <div class="skill-status-row">
              <div class="status-item">
                <span class="dot bg-gray"></span> Not Started: {{ stats.skillsOverview.byStatus.not_started || 0 }}
              </div>
              <div class="status-item">
                <span class="dot bg-orange"></span> In Progress: {{ stats.skillsOverview.byStatus.in_progress || 0 }}
              </div>
              <div class="status-item">
                <span class="dot bg-green"></span> Completed: {{ stats.skillsOverview.byStatus.completed || 0 }}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      padding: 2rem;
      background: #FAFAFA;
      min-height: 100%;
      font-family: 'Inter', sans-serif;
    }

    .dashboard-header {
      margin-bottom: 2rem;
    }
    .dashboard-header h1 {
      font-size: 1.75rem;
      font-weight: 700;
      color: #111;
      margin-bottom: 0.25rem;
      letter-spacing: -0.02em;
    }
    .dashboard-header p {
      color: #666;
      font-size: 0.95rem;
    }

    /* Skeleton Loading */
    .skeleton-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }
    .skeleton-card {
      background: #E5E7EB;
      border-radius: 1rem;
      animation: pulse 1.5s infinite ease-in-out;
    }
    .header-skeleton { grid-column: span 2; height: 300px; }
    .wide-skeleton { grid-column: span 3; height: 200px; }
    .box-skeleton { height: 140px; }

    @keyframes pulse {
      0% { opacity: 1; }
      50% { opacity: 0.5; }
      100% { opacity: 1; }
    }

    /* Empty State */
    .empty-state-card {
      background: #FFF;
      border-radius: 1rem;
      padding: 4rem 2rem;
      text-align: center;
      border: 1px dashed #D1D5DB;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .empty-icon {
      width: 80px; height: 80px;
      background: #FFF4ED;
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      margin-bottom: 1.5rem;
    }
    .empty-state-card h2 {
      font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;
    }
    .empty-state-card p {
      color: #666; font-size: 0.95rem; max-width: 400px; margin-bottom: 1.5rem;
    }
    .btn-primary {
      background: #FF5500;
      color: #FFF;
      padding: 0.75rem 1.5rem;
      border-radius: 0.5rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
    }
    .btn-primary:hover { background: #E64D00; transform: translateY(-1px); }

    /* Dashboard Grid */
    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    .dash-card {
      background: #FFF;
      border-radius: 1rem;
      padding: 1.5rem;
      border: 1px solid rgba(0,0,0,0.05);
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02), 0 2px 4px -1px rgba(0,0,0,0.02);
      display: flex;
      flex-direction: column;
    }
    
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }
    .card-header h3 {
      font-size: 1rem;
      font-weight: 600;
      color: #111;
      margin: 0;
    }
    .card-tag {
      background: #F3F4F6;
      padding: 0.2rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      color: #6B7280;
      font-weight: 500;
    }

    /* Score Trend Chart */
    .score-trend-card {
      grid-column: span 2;
      grid-row: span 2;
    }
    .chart-container {
      flex: 1;
      position: relative;
      min-height: 200px;
      width: 100%;
      margin-bottom: 1.5rem;
    }
    .trend-chart {
      position: absolute;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .current-score-footer {
      display: flex; align-items: baseline; gap: 0.5rem;
      border-top: 1px solid #F3F4F6;
      padding-top: 1rem;
    }
    .score-val { font-size: 2.5rem; font-weight: 700; color: #FF5500; line-height: 1; }
    .score-lbl { font-size: 0.85rem; color: #666; font-weight: 500; }

    /* Experience Level */
    .compact-card {
      grid-column: span 1;
    }
    .level-display {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-top: 0.5rem;
    }
    .level-icon {
      width: 56px; height: 56px;
      background: #FFFBEB;
      color: #F59E0B;
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
    }
    .level-text { display: flex; flex-direction: column; gap: 0.2rem; }
    .l-val { font-size: 1.25rem; font-weight: 600; color: #111; }
    .l-lbl { font-size: 0.75rem; color: #666; }

    /* Roadmap Progress */
    .progress-display {
      margin-top: auto;
      margin-bottom: 1rem;
    }
    .p-header {
      display: flex; justify-content: space-between; align-items: flex-end;
      margin-bottom: 0.75rem;
    }
    .p-val { font-size: 1.5rem; font-weight: 700; color: #111; line-height: 1; }
    .p-count { font-size: 0.75rem; color: #666; font-weight: 500; }
    .progress-bar-bg {
      height: 8px;
      background: #F3F4F6;
      border-radius: 999px;
      overflow: hidden;
    }
    .progress-bar-fill {
      height: 100%;
      background: #FF5500;
      border-radius: 999px;
      transition: width 1s ease-out;
    }

    /* Skills Overview */
    .skills-card {
      grid-column: span 3;
    }
    .skills-grid {
      display: grid;
      grid-template-columns: 1fr 1fr 2fr;
      gap: 1.5rem;
      align-items: center;
    }
    .skill-stat-box {
      background: #F9FAFB;
      padding: 1.5rem;
      border-radius: 0.75rem;
      text-align: center;
    }
    .ss-val { font-size: 2rem; font-weight: 700; line-height: 1; margin-bottom: 0.5rem; }
    .ss-lbl { font-size: 0.85rem; color: #666; font-weight: 500; }
    .text-blue { color: #3B82F6; }
    .text-purple { color: #8B5CF6; }

    .skill-status-row {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      padding-left: 2rem;
      border-left: 1px solid #E5E7EB;
    }
    .status-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.9rem;
      font-weight: 500;
      color: #333;
    }
    .dot { width: 10px; height: 10px; border-radius: 50%; }
    .bg-gray { background: #9CA3AF; }
    .bg-orange { background: #F59E0B; }
    .bg-green { background: #10B981; }

    @media (max-width: 900px) {
      .dashboard-grid { grid-template-columns: 1fr; }
      .score-trend-card { grid-column: span 1; grid-row: span 1; }
      .compact-card { grid-column: span 1; }
      .skills-card { grid-column: span 1; }
      .skills-grid { grid-template-columns: 1fr 1fr; }
      .skill-status-row { grid-column: span 2; border-left: none; padding-left: 0; padding-top: 1rem; border-top: 1px solid #E5E7EB; flex-direction: row; justify-content: space-between; }
    }
  `]
})
export class Dashboard implements OnInit {
  stats: DashboardStats | null = null;
  isLoading = true;
  errorMessage = '';

  private dashboardService = inject(DashboardService);
  private authService = inject(AuthService);

  ngOnInit() {
    this.fetchDashboardStats();
  }

  getUserId(): string {
    const user = this.authService.currentUser();
    if (user?.id) return user.id;
    if ((user as any)?._id) return (user as any)._id;
    
    // Fallback: parse JWT
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.userId;
      } catch (e) {}
    }
    return '';
  }

  fetchDashboardStats() {
    const userId = this.getUserId();
    if (!userId) {
      this.isLoading = false;
      this.errorMessage = 'User not found. Please log in again.';
      return;
    }

    this.isLoading = true;
    this.dashboardService.getStats(userId).subscribe({
      next: (res) => {
        setTimeout(() => {
          this.isLoading = false;
          if (res.success && res.data) {
            this.stats = res.data;
            // Ensure we have some default values if properties are missing
            if (!this.stats.resumeScoreHistory) this.stats.resumeScoreHistory = [];
            if (!this.stats.roadmapProgress) this.stats.roadmapProgress = { completedSteps: 0, totalSteps: 0, percentage: 0 };
            if (!this.stats.skillsOverview) this.stats.skillsOverview = {
              byCategory: { technical: 0, soft: 0 },
              byStatus: { not_started: 0, in_progress: 0, completed: 0 }
            };
          } else {
            this.errorMessage = res.message || 'Failed to load dashboard statistics.';
          }
        });
      },
      error: (err) => {
        setTimeout(() => {
          this.isLoading = false;
          this.errorMessage = err.error?.message || 'Error communicating with server.';
          console.error(err);
        });
      }
    });
  }

  // ---- SVG Chart Generators ---- //

  getChartPoints(): { x: number, y: number, score: number }[] {
    if (!this.stats?.resumeScoreHistory || this.stats.resumeScoreHistory.length === 0) return [];
    
    const history = this.stats.resumeScoreHistory;
    const maxDataPoints = 10;
    const displayData = history.slice(-maxDataPoints); // Show last 10
    
    const width = 400;
    const height = 120;
    const padding = 10;
    
    // Mapping 0-100 score to y-axis height (inverted because SVG y=0 is top)
    const getX = (index: number) => padding + (index * ((width - padding * 2) / Math.max(1, displayData.length - 1)));
    const getY = (score: number) => height - padding - ((score / 100) * (height - padding * 2));
    
    return displayData.map((d, i) => ({
      x: getX(i),
      y: getY(d.score),
      score: d.score
    }));
  }

  getLinePoints(): string {
    const points = this.getChartPoints();
    return points.map(p => `${p.x},${p.y}`).join(' ');
  }

  getAreaPath(): string {
    const points = this.getChartPoints();
    if (points.length === 0) return '';
    
    const width = 400;
    const height = 120;
    
    // Create the area by drawing the line, dropping down to the bottom right, and closing to bottom left
    const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const firstPt = points[0];
    const lastPt = points[points.length - 1];
    
    return `${linePath} L ${lastPt.x} ${height} L ${firstPt.x} ${height} Z`;
  }
}
