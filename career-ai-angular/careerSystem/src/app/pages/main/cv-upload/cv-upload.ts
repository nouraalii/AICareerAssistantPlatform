import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CvService } from '../../../services/cv.service';

@Component({
  selector: 'app-cv-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Upload Resume</h1>
        <p>Get instant AI-driven feedback and discover your career path.</p>
      </div>

      <div class="upload-card">
        
        <!-- Target Role Input -->
        <div class="form-group mb-4">
          <label for="targetRole">Target Role <span class="text-red">*</span></label>
          <input type="text" id="targetRole" [(ngModel)]="targetRole" placeholder="e.g. Senior Frontend Developer" class="form-control">
          <small class="hint">Our AI will evaluate your resume against this specific role.</small>
        </div>

        <!-- Mode Toggle -->
        <div class="mode-toggle">
          <button [class.active]="mode === 'file'" (click)="mode = 'file'">File Upload</button>
          <button [class.active]="mode === 'text'" (click)="mode = 'text'">Paste Text</button>
        </div>

        <!-- File Upload Mode -->
        <div *ngIf="mode === 'file'" class="drop-zone" [class.dragover]="isDragging" (dragover)="onDragOver($event)" (dragleave)="onDragLeave($event)" (drop)="onDrop($event)" (click)="fileInput.click()">
          <input type="file" #fileInput (change)="onFileSelected($event)" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden>
          
          <div class="drop-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#FF5500" stroke-width="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
          </div>
          <div class="drop-text" *ngIf="!selectedFile">
            <strong>Click to browse</strong> or drag and drop<br>
            <span class="file-hint">PDF or DOCX (Max 5MB)</span>
          </div>
          <div class="drop-text file-selected" *ngIf="selectedFile">
            <strong>{{ selectedFile.name }}</strong><br>
            <span class="file-hint">{{ formatBytes(selectedFile.size) }}</span>
          </div>
        </div>

        <!-- Text Paste Mode -->
        <div *ngIf="mode === 'text'" class="text-paste-zone">
          <textarea [(ngModel)]="cvText" placeholder="Paste your resume content here..." class="form-control text-area"></textarea>
        </div>

        <div class="error-msg" *ngIf="errorMessage">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          {{ errorMessage }}
        </div>

        <!-- Submit Button -->
        <button class="btn-primary mt-4" (click)="onSubmit()" [disabled]="isLoading || !targetRole || (mode === 'file' && !selectedFile) || (mode === 'text' && !cvText)">
          <span *ngIf="!isLoading && !isAnalyzing">Analyze Resume</span>
          <div *ngIf="isLoading || isAnalyzing" class="loading-state">
            <span class="spinner"></span>
            <span>{{ isAnalyzing ? 'AI is analyzing your resume...' : 'Uploading...' }}</span>
          </div>
        </button>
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
    .page-container {
      max-width: 600px;
      margin: 0 auto;
    }
    .page-header { margin-bottom: 2rem; text-align: center; }
    .page-header h1 { font-size: 1.75rem; font-weight: 700; color: #111; margin-bottom: 0.5rem; letter-spacing: -0.02em; }
    .page-header p { color: #666; font-size: 0.95rem; }

    .upload-card {
      background: #FFF;
      border-radius: 1rem;
      padding: 2rem;
      border: 1px solid rgba(0,0,0,0.05);
      box-shadow: 0 4px 10px rgba(0,0,0,0.03);
    }

    .form-group { display: flex; flex-direction: column; gap: 0.4rem; }
    .mb-4 { margin-bottom: 1.5rem; }
    label { font-size: 0.85rem; font-weight: 600; color: #111; }
    .text-red { color: #E11D48; }
    .form-control {
      padding: 0.75rem 1rem;
      border: 1px solid #E5E7EB;
      border-radius: 0.5rem;
      font-size: 0.95rem;
      font-family: inherit;
      transition: all 0.2s;
    }
    .form-control:focus { outline: none; border-color: #FF5500; box-shadow: 0 0 0 3px rgba(255,85,0,0.1); }
    .hint { font-size: 0.75rem; color: #6B7280; margin-top: 0.2rem; }

    .mode-toggle {
      display: flex; background: #F3F4F6; border-radius: 0.5rem; padding: 0.25rem; margin-bottom: 1.5rem;
    }
    .mode-toggle button {
      flex: 1; padding: 0.5rem; border: none; background: transparent; border-radius: 0.35rem; font-size: 0.85rem; font-weight: 600; color: #666; cursor: pointer; transition: all 0.2s;
    }
    .mode-toggle button.active { background: #FFF; color: #111; box-shadow: 0 1px 2px rgba(0,0,0,0.05); }

    .drop-zone {
      border: 2px dashed #E5E7EB; border-radius: 0.75rem; padding: 3rem 2rem; text-align: center; cursor: pointer; transition: all 0.2s; background: #FAFAFA;
    }
    .drop-zone:hover { border-color: #FF5500; background: #FFF5F0; }
    .drop-zone.dragover { border-color: #FF5500; background: #FFF5F0; }
    .drop-icon { margin-bottom: 1rem; }
    .drop-text { font-size: 0.95rem; color: #333; line-height: 1.5; }
    .file-hint { font-size: 0.8rem; color: #888; }
    .file-selected { color: #FF5500; }

    .text-area { min-height: 200px; resize: vertical; }

    .error-msg {
      background: #FFF1F2; color: #E11D48; padding: 0.75rem 1rem; border-radius: 0.5rem; font-size: 0.85rem; margin-top: 1.5rem; display: flex; align-items: center; gap: 0.5rem; font-weight: 500;
    }

    .btn-primary {
      width: 100%; background: #FF5500; color: #FFF; padding: 0.85rem; border: none; border-radius: 0.5rem; font-size: 1rem; font-weight: 600; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center;
    }
    .btn-primary:hover:not(:disabled) { background: #E64D00; transform: translateY(-1px); }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }

    .loading-state { display: flex; align-items: center; gap: 0.5rem; }
    .spinner {
      width: 1rem; height: 1rem; border: 2px solid rgba(255,255,255,0.3); border-radius: 50%; border-top-color: #FFF; animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class CvUpload {
  mode: 'file' | 'text' = 'file';
  targetRole = '';
  
  selectedFile: File | null = null;
  cvText = '';
  
  isDragging = false;
  isLoading = false;
  isAnalyzing = false;
  errorMessage = '';

  private cvService = inject(CvService);
  private router = inject(Router);

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
    if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
      this.handleFile(event.dataTransfer.files[0]);
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.handleFile(input.files[0]);
    }
  }

  handleFile(file: File) {
    this.errorMessage = '';
    
    // Validate Size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      this.errorMessage = 'File is too large. Maximum size is 5MB.';
      this.selectedFile = null;
      return;
    }

    // Validate Type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type) && !file.name.endsWith('.pdf') && !file.name.endsWith('.docx')) {
      this.errorMessage = 'Invalid file type. Only PDF and DOCX are supported.';
      this.selectedFile = null;
      return;
    }

    this.selectedFile = file;
  }

  formatBytes(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  onSubmit() {
    if (!this.targetRole) {
      this.errorMessage = 'Please provide a target role.';
      return;
    }

    this.errorMessage = '';
    this.isLoading = true;

    if (this.mode === 'file' && this.selectedFile) {
      this.cvService.uploadCVFile(this.selectedFile.name, this.selectedFile).subscribe({
        next: (res) => {
          if (res.success && res.data) {
            this.triggerAnalysis(res.data._id);
          } else {
            this.isLoading = false;
            this.errorMessage = res.message || 'Upload failed.';
          }
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = err.error?.message || 'Failed to upload file.';
        }
      });
    } else if (this.mode === 'text' && this.cvText) {
      this.cvService.submitCV('Pasted Resume', this.cvText).subscribe({
        next: (res) => {
          if (res.success && res.data) {
            this.triggerAnalysis(res.data._id);
          } else {
            this.isLoading = false;
            this.errorMessage = res.message || 'Upload failed.';
          }
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = err.error?.message || 'Failed to submit text.';
        }
      });
    }
  }

  triggerAnalysis(cvId: string) {
    this.isLoading = false;
    this.isAnalyzing = true;
    
    this.cvService.analyzeCV(cvId, this.targetRole).subscribe({
      next: (res) => {
        this.isAnalyzing = false;
        if (res.success) {
          this.router.navigate(['/cv/analysis', cvId]);
        } else {
          this.errorMessage = res.message || 'Analysis failed.';
        }
      },
      error: (err) => {
        this.isAnalyzing = false;
        this.errorMessage = err.error?.message || 'AI analysis failed. Please try again.';
      }
    });
  }
}
