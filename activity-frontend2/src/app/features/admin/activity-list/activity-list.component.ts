import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { CreateActivityDialogComponent, Activity as DialogActivity } from '../../../components/activity/create-activity-dialog/create-activity-dialog.component';
import { ViewActivityDialogComponent } from '../../../components/activity/view-activity-dialog/view-activity-dialog.component';
import { DeleteConfirmationDialogComponent } from '../../../components/activity/delete-confirmation-dialog/delete-confirmation-dialog.component';
import { AdminLayoutComponent } from '../../../components/admin/admin-layout/admin-layout.component';
import { ActivityService } from '../../../core/admin/services/activity.service';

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
  selector: 'app-activity-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatChipsModule,
    MatMenuModule,
    MatProgressBarModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatDividerModule,
    AdminLayoutComponent
  ],
  templateUrl: './activity-list.component.html',
  styleUrl: './activity-list.component.scss'
})
export class ActivityListComponent implements OnInit {
  activities: Activity[] = [];
  filteredActivities: Activity[] = [];
  isLoading = false;
  
  // Search and Filter
  searchTerm = '';
  selectedStatus = '';
  selectedDateRange = '';
  
  // Pagination
  pageSize = 12;
  currentPage = 0;
  totalActivities = 0;

  constructor(
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private activityService: ActivityService
  ) {}

  ngOnInit(): void {
    this.loadActivities();
  }

  loadActivities(): void {
    this.isLoading = true;
    
    // Load real activities from backend
    this.activityService.getAllActivities().subscribe({
      next: (backendActivities) => {
        console.log('Admin loaded activities from backend:', backendActivities);
        
        // Transform backend data to frontend format
        this.activities = backendActivities.map(activity => ({
          id: activity.activityId,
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
          icon: this.getIconForActivity(activity.name),
          iconColor: this.getColorForStatus(activity.status || 'ACTIVE'),
          createdAt: activity.startTime ? new Date(activity.startTime) : new Date(),
          updatedAt: activity.endTime ? new Date(activity.endTime) : new Date()
        }));
        
        this.totalActivities = this.activities.length;
        this.applyFilters();
        this.isLoading = false;
        console.log('Admin transformed activities:', this.activities);
      },
      error: (error) => {
        console.error('Admin error loading activities:', error);
        this.isLoading = false;
        this.snackBar.open('Error loading activities', 'Close', { duration: 3000 });
      }
    });
  }

  onSearch(): void {
    this.applyFilters();
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = [...this.activities];

    // Apply search filter
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(activity =>
        activity.name.toLowerCase().includes(term) ||
        activity.description.toLowerCase().includes(term) ||
        activity.location.toLowerCase().includes(term)
      );
    }

    // Apply status filter
    if (this.selectedStatus) {
      filtered = filtered.filter(activity => activity.status === this.selectedStatus);
    }

    // Apply date range filter
    if (this.selectedDateRange) {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      filtered = filtered.filter(activity => {
        const activityDate = new Date(activity.date);
        
        switch (this.selectedDateRange) {
          case 'today':
            return activityDate.toDateString() === today.toDateString();
          case 'week':
            const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
            return activityDate >= today && activityDate <= weekFromNow;
          case 'month':
            const monthFromNow = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate());
            return activityDate >= today && activityDate <= monthFromNow;
          case 'upcoming':
            return activityDate >= today;
          default:
            return true;
        }
      });
    }

    this.filteredActivities = filtered;
  }

  refreshData(): void {
    this.loadActivities();
    this.snackBar.open('Activities refreshed', 'Close', {
      duration: 2000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(CreateActivityDialogComponent, {
      width: '600px',
      data: {}
    });

    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        // Add the new activity to the list
        this.activities.unshift(result);
        this.applyFilters();
        this.snackBar.open('Activity created successfully!', 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
      }
    });
  }

  editActivity(activity: Activity): void {
    const dialogRef = this.dialog.open(CreateActivityDialogComponent, {
      width: '600px',
      data: { activity }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Update the activity in the list
        const index = this.activities.findIndex(a => a.id === activity.id);
        if (index !== -1) {
          this.activities[index] = { ...result, id: activity.id };
          this.applyFilters();
          this.snackBar.open('Activity updated successfully!', 'Close', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
        }
      }
    });
  }

  viewActivity(activity: Activity): void {
    const dialogRef = this.dialog.open(ViewActivityDialogComponent, {
      width: '800px',
      data: { activity }
    });

    dialogRef.afterClosed().subscribe((result: any) => {
      if (result?.action === 'edit') {
        this.editActivity(result.activity);
      } else if (result?.action === 'delete') {
        this.deleteActivity(result.activity);
      }
    });
  }

  duplicateActivity(activity: Activity): void {
    // TODO: Duplicate activity
    this.snackBar.open(`Duplicate ${activity.name}`, 'Close', {
      duration: 2000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }

  deleteActivity(activity: Activity): void {
    const dialogRef = this.dialog.open(DeleteConfirmationDialogComponent, {
      width: '500px',
      data: { activity }
    });

    dialogRef.afterClosed().subscribe((confirmed: boolean) => {
      if (confirmed) {
        // Remove activity from the list
        this.activities = this.activities.filter((a: Activity) => a.id !== activity.id);
        this.applyFilters();
        this.snackBar.open(`${activity.name} has been deleted`, 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
      }
    });
  }

  getParticipationPercentage(activity: Activity): number {
    return (activity.participantCount / activity.maxParticipants) * 100;
  }

  trackByActivityId(index: number, activity: Activity): number {
    return activity.id;
  }

  onPageChange(event: any): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    // TODO: Implement server-side pagination
  }

  private getIconForActivity(name: string): string {
    const lowerName = (name || '').toLowerCase();
    if (lowerName.includes('yoga') || lowerName.includes('wellness')) return 'spa';
    if (lowerName.includes('web') || lowerName.includes('development')) return 'code';
    if (lowerName.includes('ai') || lowerName.includes('machine learning')) return 'psychology';
    if (lowerName.includes('java') || lowerName.includes('workshop')) return 'computer';
    return 'event';
  }

  private getColorForStatus(status: string): string {
    switch ((status || '').toLowerCase()) {
      case 'active': return '#10b981';
      case 'ongoing': return '#3b82f6';
      case 'completed': return '#6b7280';
      case 'cancelled': return '#ef4444';
      default: return '#10b981';
    }
  }

  private mapBackendStatus(backendStatus: string | undefined): 'upcoming' | 'ongoing' | 'completed' | 'cancelled' {
    switch ((backendStatus || '').toLowerCase()) {
      case 'active': return 'upcoming';
      case 'ongoing': return 'ongoing';
      case 'completed': return 'completed';
      case 'cancelled': return 'cancelled';
      default: return 'upcoming';
    }
  }
}
