import { Component, computed, inject } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {
  private authService = inject(AuthService);
  private router = inject(Router);

  currentUser = this.authService.currentUser;
  
  // Track navigation ends to determine active title
  private navEnd = toSignal(
    this.router.events.pipe(filter(event => event instanceof NavigationEnd))
  );

  pageTitle = computed(() => {
    // Read route url
    const url = this.router.url;
    if (url.includes('dashboard')) return 'Dashboard';
    if (url.includes('cv')) return 'Analyze CV';
    if (url.includes('achievements')) return 'Resume History';
    if (url.includes('skills')) return 'Learning Roadmap';
    if (url.includes('goals')) return 'Skill Tracker';
    if (url.includes('ai-tools')) return 'Profile';
    return 'Career AI';
  });

  getInitials(): string {
    const user = this.currentUser();
    if (!user) return 'U';
    return (user.name || 'U')[0].toUpperCase();
  }
}
