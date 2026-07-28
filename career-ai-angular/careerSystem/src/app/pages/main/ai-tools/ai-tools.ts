import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AiToolsService } from '../../../services/ai-tools.service';
import { CvService } from '../../../services/cv.service';

@Component({
  selector: 'app-ai-tools',
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-tools.html',
  styleUrls: ['./ai-tools.css']
})
export class AiTools implements OnInit {
  resumes: any[] = [];
  selectedCvId = '';
  activeTab = 'interview';
  
  // Tool-specific inputs & outputs
  isLoading = false;
  errorMessage = '';
  
  // Interview questions
  interviewRole = '';
  interviewQuestionsResult: any = null;
  
  // Cover letter
  coverJobDesc = '';
  applicantName = '';
  coverLetterResult: any = null;
  
  // Rewrite Section
  sectionText = '';
  rewriteRole = '';
  rewriteResult: any = null;
  
  // Job Match
  matchJobDesc = '';
  jobMatchResult: any = null;

  constructor(
    private aiToolsService: AiToolsService,
    private cvService: CvService
  ) {}

  ngOnInit() {
    this.loadResumes();
  }

  loadResumes() {
    this.cvService.getMyCVs().subscribe({
      next: (res) => {
        if (res.success) {
          this.resumes = res.data || [];
          if (this.resumes.length > 0) {
            this.selectedCvId = this.resumes[0]._id;
          }
        }
      }
    });
  }

  setTab(tab: string) {
    this.activeTab = tab;
    this.errorMessage = '';
  }

  generateQuestions() {
    if (!this.selectedCvId) {
      this.errorMessage = 'Please select a resume version first.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.interviewQuestionsResult = null;

    this.aiToolsService.generateInterviewQuestions(this.selectedCvId, this.interviewRole || undefined).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.interviewQuestionsResult = res.data;
        } else {
          this.errorMessage = res.message || 'Failed to generate interview questions.';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Error generating questions.';
      }
    });
  }

  generateCoverLetter() {
    if (!this.selectedCvId) {
      this.errorMessage = 'Please select a resume version first.';
      return;
    }
    if (!this.coverJobDesc) {
      this.errorMessage = 'Please paste the Job Description.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.coverLetterResult = null;

    this.aiToolsService.generateCoverLetter(this.selectedCvId, this.coverJobDesc, this.applicantName || undefined).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.coverLetterResult = res.data;
        } else {
          this.errorMessage = res.message || 'Failed to generate cover letter.';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Error writing cover letter.';
      }
    });
  }

  rewriteResumeSection() {
    if (!this.sectionText) {
      this.errorMessage = 'Please paste the text block to rewrite.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.rewriteResult = null;

    this.aiToolsService.rewriteSection(this.sectionText, this.rewriteRole || undefined).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.rewriteResult = res.data;
        } else {
          this.errorMessage = res.message || 'Failed to rewrite section.';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Error rewriting resume section.';
      }
    });
  }

  matchJobDescription() {
    if (!this.selectedCvId) {
      this.errorMessage = 'Please select a resume version first.';
      return;
    }
    if (!this.matchJobDesc) {
      this.errorMessage = 'Please paste the target Job Description.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.jobMatchResult = null;

    this.aiToolsService.checkJobMatch(this.selectedCvId, this.matchJobDesc).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.jobMatchResult = res.data;
        } else {
          this.errorMessage = res.message || 'Failed to generate job match score.';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Error scoring job match.';
      }
    });
  }
}
