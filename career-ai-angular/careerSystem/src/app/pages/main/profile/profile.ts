import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../../services/profile.service';
import { AuthService } from '../../../services/auth.service';
import { ToastService } from '../../../services/toast.service';
import { User } from '../../../models/api.models';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="header">
        <h1>Account Settings</h1>
        <p>Manage your personal profile and security settings.</p>
      </div>

      <div class="loading-container" *ngIf="isLoading">
        <div class="spinner"></div>
      </div>

      <div class="settings-grid" *ngIf="!isLoading && user">
        
        <!-- General Info Form -->
        <div class="settings-card flex-2">
          <div class="card-header">
            <h2>General Information</h2>
          </div>
          <div class="card-body">
            
            <div class="avatar-section">
              <div class="avatar-circle">
                <span *ngIf="!user.avatar">{{ user.fullName?.charAt(0) || 'U' }}</span>
                <img *ngIf="user.avatar" [src]="user.avatar" alt="Avatar">
              </div>
              <div class="avatar-actions">
                <button class="btn-secondary btn-small">Upload New</button>
                <button class="btn-text text-red">Remove</button>
              </div>
            </div>

            <form (ngSubmit)="saveProfile()" #profileForm="ngForm">
              
              <div class="form-row">
                <div class="form-group flex-1">
                  <label for="name">Full Name</label>
                  <input type="text" id="name" name="name" [(ngModel)]="editData.fullName" class="form-control" required>
                </div>
                <div class="form-group flex-1">
                  <label for="email">Email Address</label>
                  <input type="email" id="email" name="email" [value]="user.email" class="form-control" disabled title="Email cannot be changed here">
                </div>
              </div>

              <div class="form-group">
                <label for="targetRole">Primary Target Role</label>
                <input type="text" id="targetRole" name="targetRole" [(ngModel)]="editData.targetRole" class="form-control" placeholder="e.g. Senior Frontend Developer">
              </div>

              <div class="form-group">
                <label for="bio">Professional Bio</label>
                <textarea id="bio" name="bio" [(ngModel)]="editData.bio" class="form-control textarea" rows="4" placeholder="Tell us a bit about your career goals..."></textarea>
              </div>

              <div class="form-actions">
                <button type="submit" class="btn-primary" [disabled]="isSavingProfile || profileForm.invalid">
                  {{ isSavingProfile ? 'Saving...' : 'Save Changes' }}
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- Security Form -->
        <div class="settings-card flex-1 h-fit">
          <div class="card-header">
            <h2>Security</h2>
          </div>
          <div class="card-body">
            
            <form (ngSubmit)="savePassword()" #pwdForm="ngForm">
              
              <div class="form-group">
                <label for="oldPassword">Current Password</label>
                <input type="password" id="oldPassword" name="oldPassword" [(ngModel)]="pwdData.oldPassword" class="form-control" required>
              </div>
              
              <div class="form-group">
                <label for="newPassword">New Password</label>
                <input type="password" id="newPassword" name="newPassword" [(ngModel)]="pwdData.newPassword" class="form-control" required minlength="6">
              </div>
              
              <div class="form-group">
                <label for="confirmPassword">Confirm New Password</label>
                <input type="password" id="confirmPassword" name="confirmPassword" [(ngModel)]="pwdData.confirmPassword" class="form-control" required>
                <small class="error-msg" *ngIf="pwdData.newPassword && pwdData.confirmPassword && pwdData.newPassword !== pwdData.confirmPassword">
                  Passwords do not match.
                </small>
              </div>

              <div class="form-actions mt-4">
                <button type="submit" class="btn-secondary w-full" [disabled]="isSavingPassword || pwdForm.invalid || pwdData.newPassword !== pwdData.confirmPassword">
                  {{ isSavingPassword ? 'Updating...' : 'Update Password' }}
                </button>
              </div>
            </form>

          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    :host { display: block; padding: 2rem; background: #FAFAFA; min-height: 100%; font-family: 'Inter', sans-serif; }
    .page-container { max-width: 1000px; margin: 0 auto; }
    
    .header { margin-bottom: 2rem; }
    .header h1 { font-size: 1.75rem; font-weight: 700; color: #111; margin-bottom: 0.5rem; letter-spacing: -0.02em; }
    .header p { color: #666; font-size: 0.95rem; }

    .spinner { width: 2rem; height: 2rem; border: 3px solid #FF5500; border-top-color: transparent; border-radius: 50%; animation: spin 1s linear infinite; margin: 2rem auto; }
    @keyframes spin { to { transform: rotate(360deg); } }

    .settings-grid { display: flex; gap: 1.5rem; align-items: flex-start; }
    .flex-1 { flex: 1; } .flex-2 { flex: 2; }
    .h-fit { height: fit-content; }

    .settings-card { background: #FFF; border-radius: 1rem; border: 1px solid rgba(0,0,0,0.05); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    .card-header { padding: 1.5rem 1.5rem 1rem; border-bottom: 1px solid #F3F4F6; }
    .card-header h2 { font-size: 1.1rem; font-weight: 700; color: #111; margin: 0; }
    .card-body { padding: 1.5rem; }

    .avatar-section { display: flex; align-items: center; gap: 1.5rem; margin-bottom: 2rem; }
    .avatar-circle { width: 80px; height: 80px; border-radius: 50%; background: #FF5500; color: #FFF; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 700; overflow: hidden; }
    .avatar-circle img { width: 100%; height: 100%; object-fit: cover; }
    .avatar-actions { display: flex; gap: 0.75rem; align-items: center; }

    .form-row { display: flex; gap: 1rem; }
    .form-group { display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1.25rem; }
    label { font-size: 0.85rem; font-weight: 600; color: #374151; }
    .form-control { padding: 0.75rem 1rem; border: 1px solid #E5E7EB; border-radius: 0.5rem; font-size: 0.95rem; font-family: inherit; transition: all 0.2s; }
    .form-control:focus { outline: none; border-color: #FF5500; box-shadow: 0 0 0 3px rgba(255,85,0,0.1); }
    .form-control:disabled { background: #F9FAFB; color: #9CA3AF; cursor: not-allowed; }
    .textarea { resize: vertical; min-height: 100px; }
    .error-msg { color: #E11D48; font-size: 0.8rem; margin-top: 0.2rem; }

    .form-actions { display: flex; justify-content: flex-end; padding-top: 0.5rem; border-top: 1px solid #F3F4F6; margin-top: 1.5rem; }
    .mt-4 { margin-top: 1rem; }
    .w-full { width: 100%; justify-content: center; }

    .btn-primary { background: #FF5500; color: #FFF; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; border: none; cursor: pointer; transition: all 0.2s; }
    .btn-primary:hover:not(:disabled) { background: #E64D00; transform: translateY(-1px); }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }

    .btn-secondary { background: #FFF; border: 1px solid #D1D5DB; color: #374151; padding: 0.5rem 1rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; transition: all 0.2s; }
    .btn-secondary:hover:not(:disabled) { background: #F9FAFB; }
    .btn-secondary:disabled { opacity: 0.6; cursor: not-allowed; }
    
    .btn-text { background: none; border: none; font-size: 0.9rem; font-weight: 600; cursor: pointer; }
    .text-red { color: #DC2626; } .text-red:hover { color: #991B1B; }

    @media (max-width: 768px) {
      .settings-grid { flex-direction: column; }
      .form-row { flex-direction: column; gap: 0; }
    }
  `]
})
export class Profile implements OnInit {
  user: User | null = null;
  isLoading = true;

  editData: Partial<User> = {};
  isSavingProfile = false;

  pwdData = { oldPassword: '', newPassword: '', confirmPassword: '' };
  isSavingPassword = false;

  private profileService = inject(ProfileService);
  private authService = inject(AuthService);
  private toastService = inject(ToastService);

  ngOnInit() {
    this.fetchProfile();
  }

  getUserId(): string {
    const user = this.authService.currentUser();
    if (user?.id) return user.id;
    if ((user as any)?._id) return (user as any)._id;
    const token = localStorage.getItem('token');
    if (token) {
      try { return JSON.parse(atob(token.split('.')[1])).userId; } catch (e) {}
    }
    return '';
  }

  fetchProfile() {
    const userId = this.getUserId();
    if (!userId) {
      this.isLoading = false;
      this.toastService.error('You must be logged in to view your profile.');
      return;
    }

    this.profileService.getProfile(userId).subscribe({
      next: (res) => {
        setTimeout(() => {
          this.isLoading = false;
          if (res.success && res.data) {
            this.user = res.data;
            this.editData = { fullName: this.user.fullName, bio: this.user.bio, targetRole: this.user.targetRole };
          }
        });
      },
      error: () => {
        setTimeout(() => {
          this.isLoading = false;
        });
        // Error intercepted globally
      }
    });
  }

  saveProfile() {
    this.isSavingProfile = true;
    this.profileService.updateProfile(this.editData).subscribe({
      next: (res) => {
        setTimeout(() => {
          this.isSavingProfile = false;
          if (res.success && res.data) {
            this.user = res.data;
            // Update the auth service user if necessary
            this.authService.currentUser.set({
              id: this.user._id,
              name: this.user.fullName,
              email: this.user.email,
              targetRole: this.user.targetRole
            });
            this.toastService.success('Profile updated successfully.');
          }
        });
      },
      error: () => {
        setTimeout(() => {
          this.isSavingProfile = false;
        });
      }
    });
  }

  savePassword() {
    if (this.pwdData.newPassword !== this.pwdData.confirmPassword) return;
    
    this.isSavingPassword = true;
    this.profileService.changePassword(this.pwdData.oldPassword, this.pwdData.newPassword).subscribe({
      next: (res) => {
        setTimeout(() => {
          this.isSavingPassword = false;
          if (res.success) {
            this.toastService.success('Password changed successfully.');
            this.pwdData = { oldPassword: '', newPassword: '', confirmPassword: '' };
          }
        });
      },
      error: () => {
        setTimeout(() => {
          this.isSavingPassword = false;
        });
      }
    });
  }
}
