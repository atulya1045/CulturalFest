import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ActivityService, Activity } from '../../../services/activity.service';

@Component({
  selector: 'app-admin-activity-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatDialogModule
  ],
  templateUrl: './activity-details.component.html',
  styleUrls: ['./activity-details.component.scss']
})
export class AdminActivityDetailsComponent implements OnInit {
  activity: Activity | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private activityService: ActivityService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadActivity(Number(id));
    } else {
      this.error = 'Invalid activity ID';
      this.snackBar.open(this.error, 'Close', {
        duration: 5000,
        panelClass: ['error-snackbar']
      });
      this.router.navigate(['/admin']);
    }
  }

  loadActivity(id: number): void {
    this.loading = true;
    this.error = null;
    
    console.log('Loading activity with ID:', id);
    
    this.activityService.getActivityById(id).subscribe({
      next: (activity) => {
        console.log('Activity loaded:', activity);
        this.activity = activity;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading activity:', err);
        this.error = 'Failed to load activity details. Please try again.';
        this.loading = false;
        this.snackBar.open(this.error, 'Close', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  editActivity(): void {
    if (this.activity) {
      this.router.navigate(['/admin/activities', this.activity.activityId, 'edit']);
    }
  }

  deleteActivity(): void {
    if (!this.activity) return;

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Activity',
        message: `Are you sure you want to delete "${this.activity.name}"? This action cannot be undone.`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && this.activity) {
        this.loading = true;
        this.activityService.deleteActivity(this.activity.activityId).subscribe({
          next: () => {
            this.snackBar.open('Activity deleted successfully', 'Close', {
              duration: 3000
            });
            this.router.navigate(['/admin']);
          },
          error: (err) => {
            console.error('Error deleting activity:', err);
            this.snackBar.open('Failed to delete activity. Please try again.', 'Close', {
              duration: 5000,
              panelClass: ['error-snackbar']
            });
            this.loading = false;
          }
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/admin']);
  }
}

@Component({
  selector: 'app-confirm-dialog',
  template: `
    <h2 mat-dialog-title>{{ data.title }}</h2>
    <mat-dialog-content>
      {{ data.message }}
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button [mat-dialog-close]="false">Cancel</button>
      <button mat-raised-button color="warn" [mat-dialog-close]="true">Delete</button>
    </mat-dialog-actions>
  `,
  standalone: true,
  imports: [MatDialogModule, MatButtonModule]
})
export class ConfirmDialogComponent {
  constructor(public dialogRef: MatDialogRef<ConfirmDialogComponent>,
              @Inject(MAT_DIALOG_DATA) public data: { title: string; message: string }) {}
} 