import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { ActivityService } from '../../../core/user/services/activity.service';
import { ViewActivityDialogComponent } from '../../activity/view-activity-dialog/view-activity-dialog.component';
import { environment } from '../../../../environments/environment';

interface Activity {
  id: number;
  name: string;
  description: string;
  date: Date;
  time: string;
  location: string;
  maxParticipants: number;
  participantCount: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  icon: string;
  iconColor: string;
  createdAt: Date;
  updatedAt: Date;
}

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule,
    MatInputModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatMenuModule,
    MatBadgeModule,
    RouterLink
  ],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.scss'
})
export class UserDashboardComponent implements OnInit {
  isLoading = false;
  searchTerm = '';
  selectedStatus = '';
  activities: Activity[] = [];
  filteredActivities: Activity[] = [];
  enrolledActivities: Activity[] = [];

  constructor(
    private authService: AuthService,
    private activityService: ActivityService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadActivities();
  }

  loadActivities(): void {
    this.isLoading = true;
    console.log('Loading activities...');
    
    setTimeout(() => {
      this.activityService.getAllActivities().subscribe({
        next: (activities) => {
          console.log('✅ Activities loaded successfully:', activities);
          
          if (!activities || activities.length === 0) {
            console.log('⚠️ No activities found in database');
            this.activities = [];
            this.filteredActivities = [];
            this.isLoading = false;
            return;
          }
          
          this.activities = activities.map(activity => {
            return {
              id: activity.id,
              name: activity.name,
              description: activity.description,
              date: activity.startTime ? new Date(activity.startTime) : new Date(),
              time: activity.startTime ? new Date(activity.startTime).toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: true 
              }) : '09:00 AM',
              location: activity.venue?.location || activity.event?.name || 'TBD',
              maxParticipants: activity.maxParticipants || 0,
              participantCount: activity.currentParticipants || 0,
              status: this.mapBackendStatus(activity.status),
              icon: this.getActivityIcon(activity.name),
              iconColor: this.getActivityIconColor(activity.status),
              createdAt: new Date(),
              updatedAt: new Date()
            };
          });
          
          this.filteredActivities = [...this.activities];
          this.isLoading = false;
        },
        error: (error) => {
          console.error('❌ Error loading activities:', error);
          this.isLoading = false;
          
          let errorMessage = 'Error loading activities. ';
          if (error.status === 0) {
            errorMessage += 'Backend server is not running on port 8081.';
          } else if (error.status === 404) {
            errorMessage += 'API endpoint not found.';
          } else {
            errorMessage += `Server error: ${error.status}`;
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
        }
      });
    }, 100);
  }

  filterActivities(): void {
    let filtered = [...this.activities];

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(activity =>
        activity.name.toLowerCase().includes(term) ||
        activity.description.toLowerCase().includes(term) ||
        activity.location.toLowerCase().includes(term)
      );
    }

    if (this.selectedStatus) {
      filtered = filtered.filter(activity => activity.status === this.selectedStatus);
    }

    this.filteredActivities = filtered;
  }

  getCurrentUsername(): string {
    const userId = this.authService.getCurrentUserId();
    return userId ? userId.toString() : 'User';
  }

  getUpcomingCount(): number {
    return this.activities.filter(a => a.status === 'upcoming').length;
  }

  getEnrollmentPercentage(activity: Activity): number {
    return Math.round((activity.participantCount / activity.maxParticipants) * 100);
  }

  getProgressBarClass(activity: Activity): string {
    const percentage = this.getEnrollmentPercentage(activity);
    if (percentage >= 90) return 'high';
    if (percentage >= 70) return 'medium';
    return 'low';
  }

  isEnrolled(activity: Activity): boolean {
    return this.enrolledActivities.some(enrolled => enrolled.id === activity.id);
  }

  toggleEnrollment(activity: Activity): void {
    const isCurrentlyEnrolled = this.isEnrolled(activity);
    
    if (isCurrentlyEnrolled) {
      this.enrolledActivities = this.enrolledActivities.filter(enrolled => enrolled.id !== activity.id);
      activity.participantCount--;
      this.snackBar.open(`Unenrolled from ${activity.name}`, 'Close', { duration: 2000 });
    } else {
      if (activity.participantCount < activity.maxParticipants) {
        this.enrolledActivities.push(activity);
        activity.participantCount++;
        this.snackBar.open(`Enrolled in ${activity.name}`, 'Close', { duration: 2000 });
      } else {
        this.snackBar.open('Activity is full', 'Close', { duration: 2000 });
      }
    }
  }

  viewActivityDetails(activity: Activity): void {
    const dialogRef = this.dialog.open(ViewActivityDialogComponent, {
      width: '85vw',
      maxWidth: '900px',
      height: '85vh',
      maxHeight: '750px',
      data: { activity },
      panelClass: 'user-activity-dialog',
      disableClose: false,
      autoFocus: false
    });

    dialogRef.afterClosed().subscribe(result => {
      // Handle dialog result if needed
    });
  }

  trackByActivityId(index: number, activity: Activity): number {
    return activity.id;
  }

  logout(): void {
    this.authService.logout();
  }

  createSampleData(): void {
    this.isLoading = true;
    console.log('Creating sample data...');
    this.snackBar.open('Creating sample data...', 'Close', { duration: 2000 });
    
    fetch(`${environment.apiUrl}/api/test/create-sample-data`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    })
    .then(response => {
      console.log('Sample data creation response status:', response.status);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.text();
    })
    .then(result => {
      console.log('✅ Sample data creation result:', result);
      this.snackBar.open('Sample data created successfully! Reloading activities...', 'Close', { duration: 3000 });
      setTimeout(() => {
        this.loadActivities();
      }, 1000);
    })
    .catch(error => {
      console.error('❌ Error creating sample data:', error);
      this.snackBar.open(`Error creating sample data: ${error.message}`, 'Close', { duration: 5000 });
      this.isLoading = false;
    });
  }

  private mapBackendStatus(backendStatus: string | undefined): 'upcoming' | 'ongoing' | 'completed' | 'cancelled' {
    switch (backendStatus?.toLowerCase()) {
      case 'active': return 'upcoming';
      case 'ongoing': return 'ongoing';
      case 'completed': return 'completed';
      case 'cancelled': return 'cancelled';
      default: return 'upcoming';
    }
  }

  private getActivityIcon(name: string): string {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('yoga') || lowerName.includes('wellness')) return 'spa';
    if (lowerName.includes('web') || lowerName.includes('development')) return 'code';
    if (lowerName.includes('ai') || lowerName.includes('machine learning')) return 'psychology';
    if (lowerName.includes('java') || lowerName.includes('workshop')) return 'computer';
    return 'event';
  }

  private getActivityIconColor(status: string | undefined): string {
    switch (status?.toLowerCase()) {
      case 'active': return '#10b981';
      case 'ongoing': return '#3b82f6';
      case 'completed': return '#6b7280';
      case 'cancelled': return '#ef4444';
      default: return '#10b981';
    }
  }
}