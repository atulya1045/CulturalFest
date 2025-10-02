import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivityService, Activity } from '../../../admin/services/activity.service';
import { AuthService } from '../../../auth/auth.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { catchError, finalize, of, switchMap, throwError } from 'rxjs';

interface ParticipantActivity {
  id: number;
  participant: {
    id: number;
    username: string;
    name: string;
    email: string;
    phone: string;
    role: string;
    department: string | null;
    collegeName: string;
    createdAt: string;
    updatedAt: string;
  };
  activity: Activity;
}

@Component({
  selector: 'app-activity-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './activity-details.component.html',
  styleUrls: ['./activity-details.component.scss']
})
export class ActivityDetailsComponent implements OnInit {
  activity: Activity | null = null;
  isEnrolled: boolean = false;
  isEnrollmentLoading: boolean = false;
  loading: boolean = true;
  error: string | null = null;
  participantActivityId: number | null = null;
  currentActivityId: number | null = null;

  constructor(
    public route: ActivatedRoute,
    private activityService: ActivityService,
    private authService: AuthService,
    private enrollmentService: EnrollmentService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.currentActivityId = parseInt(this.route.snapshot.paramMap.get('id') || '', 10);
    if (this.currentActivityId) {
      this.loadActivity(this.currentActivityId);
    } else {
      this.error = 'Invalid activity ID';
      this.loading = false;
    }
  }

  loadActivity(activityId: number): void {
    this.loading = true;
    this.error = null;
    
    console.log('Loading activity with ID:', activityId);
    
    this.activityService.getActivityById(activityId).subscribe({
      next: (activity) => {
        console.log('Activity loaded:', activity);
        this.activity = activity;
        this.loading = false;
        
        // Check enrollment status
        this.checkEnrollment();
      },
      error: (error) => {
        console.error('Error loading activity:', error);
        this.error = 'Error loading activity details. Please try again later.';
        this.loading = false;
      }
    });
  }

  retry(): void {
    if (this.currentActivityId) {
      this.loadActivity(this.currentActivityId);
    }
  }

  private checkEnrollment(): void {
    if (!this.activity) {
      console.error('Check enrollment failed: No activity');
      return;
    }

    console.log('Checking enrollment for activity:', this.activity.activityId);
    
    this.isEnrollmentLoading = true;
    this.enrollmentService.getMyActivities()
      .pipe(finalize(() => this.isEnrollmentLoading = false))
      .subscribe({
        next: (myActivities) => {
          console.log('My activities:', myActivities);
          this.isEnrolled = myActivities.some(pa => pa.activity.activityId === this.activity?.activityId);
        },
        error: (err) => {
          console.error('Error checking enrollment:', err);
          this.snackBar.open('Failed to check enrollment status', 'Close', { duration: 3000 });
        }
      });
  }

  toggleEnrollment(): void {
    if (!this.activity) {
      console.error('Toggle enrollment failed: No activity');
      return;
    }

    console.log('Toggling enrollment for activity:', this.activity.activityId);
    
    this.isEnrollmentLoading = true;
    
    if (this.isEnrolled) {
      // Unenroll
      this.enrollmentService.unenroll(this.activity.activityId)
        .pipe(finalize(() => this.isEnrollmentLoading = false))
        .subscribe({
          next: () => {
            console.log('Successfully unenrolled');
            this.isEnrolled = false;
            this.snackBar.open('Successfully unenrolled from activity', 'Close', { duration: 3000 });
          },
          error: (error) => {
            console.error('Error unenrolling:', error);
            this.snackBar.open(error.message || 'Failed to unenroll from activity', 'Close', { duration: 3000 });
            this.checkEnrollment(); // Refresh enrollment status
          }
        });
    } else {
      // Enroll
      this.enrollmentService.enroll(this.activity.activityId)
        .pipe(finalize(() => this.isEnrollmentLoading = false))
        .subscribe({
          next: (response) => {
            console.log('Successfully enrolled:', response);
            this.isEnrolled = true;
            this.snackBar.open('Successfully enrolled in activity', 'Close', { duration: 3000 });
          },
          error: (error) => {
            console.error('Error enrolling:', error);
            this.snackBar.open(error.message || 'Failed to enroll in activity', 'Close', { duration: 3000 });
            this.checkEnrollment(); // Refresh enrollment status
          }
        });
    }
  }
} 