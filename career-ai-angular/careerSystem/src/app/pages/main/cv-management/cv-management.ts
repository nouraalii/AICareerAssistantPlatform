import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CvService } from '../../../services/cv.service';

@Component({
  selector: 'app-cv-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './cv-management.html',
  styleUrls: ['./cv-management.css']
})
export class CvManagement implements OnInit {
  cvList: any[] = [];
  selectedCv: any = null;
  selectedFile: File | null = null;
  
  // Upload inputs
  uploadTitle = '';
  textTitle = '';
  textContent = '';
  
  // Analysis inputs
  targetRole = 'Frontend Developer';
  isAnalyzing = false;
  
  // Comparison state
  compareV1 = '';
  compareV2 = '';
  comparisonResult: any = null;
  isComparing = false;
  
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private cvService: CvService) {}

  ngOnInit() {
    this.loadCVs();
  }

  loadCVs() {
    this.isLoading = true;
    this.errorMessage = '';
    this.cvService.getMyCVs().subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.cvList = res.data || [];
          if (this.cvList.length > 0 && !this.selectedCv) {
            // Check if we already have an analyzed CV
            const analyzed = this.cvList.find(c => c.analysis && c.analysis.analyzedAt);
            if (analyzed) {
              this.selectCV(analyzed._id);
            }
          }
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Error loading resumes.';
      }
    });
  }

  selectCV(cvId: string) {
    this.cvService.getCVById(cvId).subscribe({
      next: (res) => {
        if (res.success) {
          this.selectedCv = res.data;
          this.targetRole = this.selectedCv.analysis?.targetRole || 'Frontend Developer';
        }
      }
    });
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  triggerAnalysisAfterUpload() {
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.selectedFile) {
      // Fallback: analyze selected CV if exists
      if (this.selectedCv) {
        this.runAnalysis();
      } else {
        this.isLoading = false;
        this.errorMessage = 'Please select a resume file first.';
      }
      return;
    }

    const title = this.uploadTitle || this.selectedFile.name;
    this.cvService.uploadCVFile(title, this.selectedFile).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          const cvId = res.data._id;
          // Trigger analysis immediately
          this.cvService.analyzeCV(cvId, this.targetRole).subscribe({
            next: (analysisRes) => {
              this.isLoading = false;
              if (analysisRes.success) {
                this.successMessage = 'Resume analysis complete!';
                this.selectCV(cvId);
                this.loadCVs();
              }
            },
            error: (err) => {
              this.isLoading = false;
              this.errorMessage = err.error?.message || 'Upload succeeded but AI analysis failed.';
            }
          });
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Error uploading file.';
      }
    });
  }

  uploadResume() {
    this.triggerAnalysisAfterUpload();
  }

  submitTextResume() {
    if (!this.textContent) {
      this.errorMessage = 'Please paste your resume content.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.cvService.submitCV(this.textTitle || 'Plain Text CV', this.textContent).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.successMessage = 'Resume text submitted successfully!';
          this.textTitle = '';
          this.textContent = '';
          this.loadCVs();
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Error submitting plain text resume.';
      }
    });
  }

  runAnalysis() {
    if (!this.selectedCv) return;

    this.isAnalyzing = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.cvService.analyzeCV(this.selectedCv._id, this.targetRole).subscribe({
      next: (res) => {
        this.isAnalyzing = false;
        if (res.success) {
          this.successMessage = 'Resume analysis complete!';
          this.selectCV(this.selectedCv._id);
          this.loadCVs();
        }
      },
      error: (err) => {
        this.isAnalyzing = false;
        this.errorMessage = err.error?.message || 'Error running AI resume analysis.';
      }
    });
  }

  compareCVs() {
    if (!this.compareV1 || !this.compareV2) {
      this.errorMessage = 'Please select two different resume versions to compare.';
      return;
    }

    this.isComparing = true;
    this.errorMessage = '';
    this.comparisonResult = null;

    // @ts-ignore
    /* this.cvService.compareVersions(this.compareV1, this.compareV2).subscribe({
      next: (res: any) => {
        this.isComparing = false;
        if (res.success) {
          this.comparisonResult = res.data;
        } else {
          this.errorMessage = res.message || 'Failed to compare CV versions.';
        }
      },
      error: (err) => {
        this.isComparing = false;
        this.errorMessage = err.error?.message || 'Error comparing resume versions.';
      }
    }); */
  }
}
