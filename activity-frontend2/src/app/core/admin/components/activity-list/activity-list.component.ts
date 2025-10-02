import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivityService, Activity } from '../../services/activity.service';
import { ActivityFormComponent } from '../activity-form/activity-form.component';

@Component({
  selector: 'app-activity-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="activity-list-container">
      <div class="header">
        <h1>Manage Activities</h1>
        <button mat-raised-button color="primary" (click)="openCreateDialog()">
          <mat-icon>add</mat-icon>
          Create Activity
        </button>
      </div>

      <div *ngIf="loading" class="loading">
        Loading activities...
      </div>

      <div *ngIf="error" class="error">
        {{ error }}
      </div>

      <table mat-table [dataSource]="activities" *ngIf="!loading && !error" class="mat-elevation-z8">
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef>Name</th>
          <td mat-cell *matCellDef="let activity">{{ activity.name }}</td>
        </ng-container>

        <ng-container matColumnDef="description">
          <th mat-header-cell *matHeaderCellDef>Description</th>
          <td mat-cell *matCellDef="let activity">{{ activity.description }}</td>
        </ng-container>

        <ng-container matColumnDef="venue">
          <th mat-header-cell *matHeaderCellDef>Venue</th>
          <td mat-cell *matCellDef="let activity">{{ activity.venue.name }}</td>
        </ng-container>

        <ng-container matColumnDef="startTime">
          <th mat-header-cell *matHeaderCellDef>Start Time</th>
          <td mat-cell *matCellDef="let activity">{{ activity.startTime | date:'short' }}</td>
        </ng-container>

        <ng-container matColumnDef="endTime">
          <th mat-header-cell *matHeaderCellDef>End Time</th>
          <td mat-cell *matCellDef="let activity">{{ activity.endTime | date:'short' }}</td>
        </ng-container>

        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef>Status</th>
          <td mat-cell *matCellDef="let activity">{{ activity.status }}</td>
        </ng-container>

        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>Actions</th>
          <td mat-cell *matCellDef="let activity">
            <button mat-icon-button color="primary" [routerLink]="['/admin/activities', activity.id]">
              <mat-icon>visibility</mat-icon>
            </button>
            <button mat-icon-button color="accent" (click)="openEditDialog(activity)">
              <mat-icon>edit</mat-icon>
            </button>
            <button mat-icon-button color="warn" (click)="deleteActivity(activity.id)">
              <mat-icon>delete</mat-icon>
            </button>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
      </table>
    </div>
  `,
  styles: [`
    .activity-list-container {
      padding: 20px;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .loading, .error {
      text-align: center;
      padding: 20px;
      font-size: 18px;
    }

    .error {
      color: #f44336;
    }

    table {
      width: 100%;
    }

    .mat-column-actions {
      width: 150px;
      text-align: center;
    }
  `]
})
export class ActivityListComponent implements OnInit {
  activities: Activity[] = [];
  loading = false;
  error: string | null = null;
  displayedColumns: string[] = ['name', 'description', 'venue', 'startTime', 'endTime', 'status', 'actions'];

  constructor(
    private activityService: ActivityService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadActivities();
  }

  loadActivities(): void {
    this.loading = true;
    this.error = null;
    this.activityService.getAllActivities().subscribe({
      next: (activities) => {
        this.activities = activities;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load activities';
        this.loading = false;
        console.error('Error loading activities:', err);
      }
    });
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(ActivityFormComponent, {
      width: '500px',
      data: { mode: 'create' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadActivities();
      }
    });
  }

  openEditDialog(activity: Activity): void {
    const dialogRef = this.dialog.open(ActivityFormComponent, {
      width: '500px',
      data: { mode: 'edit', activity }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadActivities();
      }
    });
  }

  deleteActivity(id: number): void {
    if (confirm('Are you sure you want to delete this activity?')) {
      this.activityService.deleteActivity(id).subscribe({
        next: () => {
          this.snackBar.open('Activity deleted successfully', 'Close', { duration: 3000 });
          this.loadActivities();
        },
        error: (err) => {
          this.snackBar.open('Failed to delete activity', 'Close', { duration: 3000 });
          console.error('Error deleting activity:', err);
        }
      });
    }
  }
} 