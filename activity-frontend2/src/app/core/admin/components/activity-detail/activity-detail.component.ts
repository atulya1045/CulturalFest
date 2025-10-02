import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivityService, Activity } from '../../services/activity.service';
import { ActivityFormComponent } from '../activity-form/activity-form.component';

@Component({
  selector: 'app-activity-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="activity-detail-container">
      <div *ngIf="loading" class="loading">
        Loading activity details...
      </div>

      <div *ngIf="error" class="error">
        {{ error }}
      </div>

      <mat-card *ngIf="activity && !loading && !error" class="activity-card">
        <mat-card-header>
          <mat-card-title>{{ activity.name }}</mat-card-title>
          <mat-card-subtitle>Status: {{ activity.status }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p><strong>Description:</strong> {{ activity.description }}</p>
          <p><strong>Start Time:</strong> {{ activity.startTime | date:'short' }}</p>
          <p><strong>End Time:</strong> {{ activity.endTime | date:'short' }}</p>
          <div class="activity-details">
            <p *ngIf="activity.venue">
              <strong>Venue:</strong> {{ activity.venue.name }}
            </p>
            <p *ngIf="activity.venue">
              <strong>Location:</strong> {{ activity.venue.location }}
            </p>
            <p *ngIf="activity.judge">
              <strong>Judge:</strong> {{ activity.judge.name }}
            </p>
          </div>
          <p><strong>Max Participants:</strong> {{ activity.maxParticipants }}</p>
          <p><strong>Current Participants:</strong> {{ activity.currentParticipants }}</p>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" (click)="openEditDialog()">
            <mat-icon>edit</mat-icon>
            Edit Activity
          </button>
          <button mat-raised-button color="warn" (click)="deleteActivity()">
            <mat-icon>delete</mat-icon>
            Delete Activity
          </button>
          <button mat-button (click)="goBack()">
            <mat-icon>arrow_back</mat-icon>
            Back to List
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .activity-detail-container {
      padding: 20px;
    }

    .loading, .error {
      text-align: center;
      padding: 20px;
      font-size: 18px;
    }

    .error {
      color: #f44336;
    }

    .activity-card {
      max-width: 800px;
      margin: 0 auto;
    }

    mat-card-content {
      padding: 20px 0;
    }

    mat-card-content p {
      margin: 10px 0;
    }

    mat-card-actions {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
    }

    .activity-details {
      margin-bottom: 10px;
    }
  `]
})
export class ActivityDetailComponent implements OnInit {
  activity: Activity | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private activityService: ActivityService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadActivity(parseInt(id, 10));
    } else {
      this.error = 'No activity ID provided';
    }
  }

  loadActivity(id: number): void {
    this.loading = true;
    this.error = null;
    this.activityService.getActivityById(id).subscribe({
      next: (activity) => {
        this.activity = activity;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load activity details';
        this.loading = false;
        console.error('Error loading activity:', err);
      }
    });
  }

  openEditDialog(): void {
    if (!this.activity) return;

    const dialogRef = this.dialog.open(ActivityFormComponent, {
      width: '500px',
      data: { mode: 'edit', activity: this.activity }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadActivity(this.activity!.activityId);
      }
    });
  }

  deleteActivity(): void {
    if (!this.activity) return;

    if (confirm('Are you sure you want to delete this activity?')) {
      this.activityService.deleteActivity(this.activity.activityId).subscribe({
        next: () => {
          this.snackBar.open('Activity deleted successfully', 'Close', { duration: 3000 });
          this.router.navigate(['/admin/activities']);
        },
        error: (err) => {
          this.snackBar.open('Failed to delete activity', 'Close', { duration: 3000 });
          console.error('Error deleting activity:', err);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/admin/activities']);
  }
} 