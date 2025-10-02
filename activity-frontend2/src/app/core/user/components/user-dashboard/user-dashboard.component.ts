import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule, Router } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivityService, Activity } from '../../../admin/services/activity.service';
import { AuthService } from '../../../auth/auth.service';

interface UserProfile {
  name?: string;
  email?: string;
  role?: string;
  collegeName?: string;
}

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
    MatTabsModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {
  activities: Activity[] = [];
  loading = false;
  error: string | null = null;
  userProfile: UserProfile = {
    name: 'John Doe',
    email: 'john@example.com',
    role: 'User',
    collegeName: 'Example College'
  };

  constructor(
    private activityService: ActivityService,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadActivities();
  }

  loadActivities(): void {
    this.loading = true;
    this.error = null;
    this.activityService.getAllActivities().subscribe({
      next: (activities) => {
        console.log('Received activities:', activities);
        this.activities = activities;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading activities:', err);
        this.error = 'Failed to load activities. Please try again later.';
        this.loading = false;
      }
    });
  }

  viewActivityDetails(activity: Activity): void {
    if (!activity?.activityId) {
      console.error('Invalid activity data:', activity);
      return;
    }
    
    this.router.navigate(['/activities', activity.activityId.toString()]);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
} 