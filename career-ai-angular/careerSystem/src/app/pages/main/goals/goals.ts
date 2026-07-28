import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GoalsService } from '../../../services/goals.service';

@Component({
  selector: 'app-goals',
  imports: [CommonModule, FormsModule],
  templateUrl: './goals.html',
  styleUrls: ['./goals.css']
})
export class Goals implements OnInit {
  goalsList: any[] = [];
  showAddForm = false;
  
  // Add Goal Form
  newTitle = '';
  newTargetRole = '';
  newTargetScore: number | undefined;
  newTargetLevel = '';
  newDeadline = '';

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private goalsService: GoalsService) {}

  ngOnInit() {
    this.loadGoals();
  }

  loadGoals() {
    this.isLoading = true;
    this.errorMessage = '';
    this.goalsService.getGoals().subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.goalsList = res.data;
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Error loading goals.';
      }
    });
  }

  createGoal() {
    if (!this.newTitle) {
      this.errorMessage = 'Goal title is required.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const payload = {
      title: this.newTitle,
      targetRole: this.newTargetRole || undefined,
      targetScore: this.newTargetScore || undefined,
      targetLevel: this.newTargetLevel || undefined,
      deadline: this.newDeadline || undefined
    };

    this.goalsService.createGoal(payload).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.successMessage = `Goal "${this.newTitle}" created successfully!`;
          this.newTitle = '';
          this.showAddForm = false;
          this.loadGoals();
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Error creating goal.';
      }
    });
  }

  completeOrDeleteGoal(goalId: string) {
    this.errorMessage = '';
    this.successMessage = '';

    this.goalsService.deleteGoal(goalId).subscribe({
      next: (res) => {
        if (res.success) {
          this.successMessage = 'Goal archived/completed!';
          this.loadGoals();
        }
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Error removing goal.';
      }
    });
  }
}
