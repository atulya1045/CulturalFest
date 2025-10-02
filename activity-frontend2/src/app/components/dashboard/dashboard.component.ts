import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { CreateActivityDialogComponent } from '../activity/create-activity-dialog/create-activity-dialog.component';
import { AdminLayoutComponent } from '../admin/admin-layout/admin-layout.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    AdminLayoutComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  constructor(
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(CreateActivityDialogComponent, {
      width: '600px',
      data: {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.snackBar.open('Activity created successfully!', 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
      }
    });
  }

  navigateToActivities(): void {
    this.router.navigate(['/admin/activities']);
  }
  recentActivities = [
    {
      name: 'Annual Tech Conference',
      date: 'Dec 15, 2024',
      status: 'Upcoming',
      statusColor: '#3b82f6',
      icon: 'computer',
      color: '#3b82f6'
    },
    {
      name: 'Cultural Fest 2024',
      date: 'Dec 10, 2024',
      status: 'In Progress',
      statusColor: '#f59e0b',
      icon: 'music_note',
      color: '#f59e0b'
    },
    {
      name: 'Sports Tournament',
      date: 'Nov 28, 2024',
      status: 'Completed',
      statusColor: '#10b981',
      icon: 'sports_soccer',
      color: '#10b981'
    },
    {
      name: 'Workshop Series',
      date: 'Nov 20, 2024',
      status: 'Completed',
      statusColor: '#10b981',
      icon: 'school',
      color: '#10b981'
    }
  ];
}
