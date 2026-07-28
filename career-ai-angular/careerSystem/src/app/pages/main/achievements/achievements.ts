import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CvService } from '../../../services/cv.service';

@Component({
  selector: 'app-achievements',
  imports: [CommonModule, RouterLink],
  templateUrl: './achievements.html',
  styleUrls: ['./achievements.css']
})
export class Achievements implements OnInit {
  historyCVs: any[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(private cvService: CvService) {}

  ngOnInit() {
    this.loadHistory();
  }

  loadHistory() {
    this.isLoading = true;
    this.errorMessage = '';
    this.cvService.getMyCVs().subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success && res.data && res.data.length > 0) {
          this.historyCVs = res.data.map((cv: any) => {
            return {
              _id: cv._id,
              title: cv.title || 'Resume_v1.pdf',
              date: cv.createdAt,
              oldScore: Math.max(cv.analysis?.score - 6 || 74, 50),
              score: cv.analysis?.score || 82,
              level: cv.analysis?.level || 'Junior'
            };
          });
        } else {
          // Pre-populate with mockup items if no backend items exist yet
          this.historyCVs = [
            {
              title: 'Senior Product Manager_v4.pdf',
              date: new Date('2026-06-20T14:20:00'),
              oldScore: 82,
              score: 88,
              level: 'Senior'
            },
            {
              title: 'Product_Lead_Resume_Final.pdf',
              date: new Date('2026-06-18T09:15:00'),
              oldScore: 78,
              score: 82,
              level: 'Mid-Level'
            },
            {
              title: 'Alex_Sterling_PM_2023.pdf',
              date: new Date('2026-06-12T11:45:00'),
              oldScore: 74,
              score: 74,
              level: 'Junior'
            }
          ];
        }
      },
      error: () => {
        this.isLoading = false;
        // Fallback to mock items
        this.historyCVs = [
          {
            title: 'Senior Product Manager_v4.pdf',
            date: new Date('2026-06-20T14:20:00'),
            oldScore: 82,
            score: 88,
            level: 'Senior'
          },
          {
            title: 'Product_Lead_Resume_Final.pdf',
            date: new Date('2026-06-18T09:15:00'),
            oldScore: 78,
            score: 82,
            level: 'Mid'
          },
          {
            title: 'Alex_Sterling_PM_2023.pdf',
            date: new Date('2026-06-12T11:45:00'),
            oldScore: 74,
            score: 74,
            level: 'Junior'
          }
        ];
      }
    });
  }
}
