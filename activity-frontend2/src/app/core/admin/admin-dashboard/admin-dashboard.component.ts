import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTabsModule } from '@angular/material/tabs';
import { Router } from '@angular/router';
import { ActivityService, Activity } from '../../services/activity.service';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ViewActivityDialogComponent } from '../../../components/activity/view-activity-dialog/view-activity-dialog.component';
import { environment } from '../../../../environments/environment';

interface ReportData {
  totalActivities: number;
  activeActivities: number;
  completedActivities: number;
  totalEnrollments: number;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatTabsModule,
    MatDialogModule
  ],
  template: `
    <div class="admin-dashboard">
      <div class="dashboard-header">
        <div class="header-content">
          <h1>Admin Dashboard</h1>
          <p>Manage activities and participants</p>
        </div>
        <button 
          mat-raised-button 
          color="warn" 
          class="logout-button" 
          (click)="handleLogout()" 
          type="button">
          <mat-icon>logout</mat-icon>
          Logout
        </button>
      </div>

      <mat-tab-group (selectedTabChange)="setActiveTab($event.tab.textLabel)">
        <mat-tab label="Manage Activities">
          <div class="tab-content">
            <div class="activity-actions">
              <button mat-raised-button color="primary" (click)="toggleCreateForm()" type="button">
                <mat-icon>add</mat-icon>
                Create Activity
              </button>
            </div>

            <!-- Create Activity Form -->
            <div *ngIf="showCreateForm" class="create-activity-form">
              <mat-card>
                <mat-card-header>
                  <mat-card-title>Create New Activity</mat-card-title>
                </mat-card-header>
                <mat-card-content>
                  <form [formGroup]="activityForm" (ngSubmit)="handleCreateActivity()">
                    <mat-form-field appearance="outline" class="full-width">
                      <mat-label>Activity Name</mat-label>
                      <input matInput formControlName="name" required>
                      <mat-error *ngIf="activityForm.get('name')?.invalid && activityForm.get('name')?.touched">
                        Name is required and must be at least 3 characters
                      </mat-error>
                    </mat-form-field>

                    <mat-form-field appearance="outline" class="full-width">
                      <mat-label>Description</mat-label>
                      <textarea matInput formControlName="description" rows="3" required></textarea>
                      <mat-error *ngIf="activityForm.get('description')?.invalid && activityForm.get('description')?.touched">
                        Description is required and must be at least 10 characters
                      </mat-error>
                    </mat-form-field>

                    <mat-form-field appearance="outline" class="full-width">
                      <mat-label>Event ID</mat-label>
                      <input matInput formControlName="eventId" type="number" required>
                      <mat-error *ngIf="activityForm.get('eventId')?.invalid && activityForm.get('eventId')?.touched">
                        Please enter a valid event ID
                      </mat-error>
                    </mat-form-field>

                    <div class="form-actions">
                      <button mat-raised-button color="primary" type="submit" [disabled]="activityForm.invalid || loading">
                        <mat-spinner diameter="20" *ngIf="loading"></mat-spinner>
                        <span *ngIf="!loading">Create Activity</span>
                      </button>
                      <button mat-button type="button" (click)="cancelCreateForm()">Cancel</button>
                    </div>
                  </form>
                </mat-card-content>
              </mat-card>
            </div>

            <div *ngIf="loading" class="loading-spinner">
              <mat-spinner></mat-spinner>
              <p>Loading activities...</p>
            </div>

            <div *ngIf="error" class="error-message">
              <mat-card>
                <mat-card-content>
                  <p>{{ error }}</p>
                </mat-card-content>
              </mat-card>
            </div>

            <div *ngIf="!loading && !error && activities.length === 0" class="empty-state">
              <mat-card>
                <mat-card-content>
                  <p>No activities found. Create your first activity!</p>
                </mat-card-content>
              </mat-card>
            </div>

            <div *ngIf="!loading && !error && activities.length > 0" class="activities-grid">
              <mat-card *ngFor="let activity of activities" class="activity-card">
                <mat-card-header>
                  <mat-card-title>{{ activity.name }}</mat-card-title>
                </mat-card-header>
                <mat-card-content>
                  <p>{{ activity.description }}</p>
                  <p><strong>Event:</strong> {{ activity.event?.name || 'N/A' }}</p>
                  <p><strong>Judge:</strong> {{ activity.judge?.name || 'N/A' }}</p>
                  <p><strong>Time:</strong> {{ activity.startTime ? (activity.startTime | date:'short') : 'TBD' }}</p>
                  <p><strong>Status:</strong> {{ activity.status || 'Active' }}</p>
                  <p><strong>Max Participants:</strong> {{ activity.maxParticipants || 'Unlimited' }}</p>
                </mat-card-content>
                <mat-card-actions>
                  <button mat-button color="primary" (click)="viewActivityDetails(activity)">
                    View Details
                  </button>
                </mat-card-actions>
              </mat-card>
            </div>
          </div>
        </mat-tab>

        <mat-tab label="Reports">
          <div class="tab-content">
            <div class="reports-section">
              <h2>Activity Reports</h2>
              <div class="report-actions">
                <button mat-raised-button color="primary" (click)="generateActivityReport()">
                  <mat-icon>assessment</mat-icon>
                  Generate Report
                </button>
                <button mat-raised-button color="accent" (click)="exportToCSV()" [disabled]="!reportData">
                  <mat-icon>download</mat-icon>
                  Export CSV
                </button>
                <button mat-raised-button (click)="generatePDF()" [disabled]="!reportData">
                  <mat-icon>picture_as_pdf</mat-icon>
                  Generate PDF
                </button>
              </div>

              <div *ngIf="reportData" class="report-summary">
                <h3>Report Summary</h3>
                <p><strong>Total Activities:</strong> {{ reportData.totalActivities }}</p>
                <p><strong>Active Activities:</strong> {{ reportData.activeActivities }}</p>
                <p><strong>Completed Activities:</strong> {{ reportData.completedActivities }}</p>
                <p><strong>Total Enrollments:</strong> {{ reportData.totalEnrollments }}</p>
              </div>
            </div>
          </div>
        </mat-tab>
      </mat-tab-group>
    </div>
  `,
  styles: [`
    .admin-dashboard {
      padding: 20px;
      min-height: 100vh;
      background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .header-content h1 {
      font-size: 2rem;
      margin: 0;
      background: linear-gradient(90deg, #00ff88, #00b8ff);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .header-content p {
      color: rgba(255, 255, 255, 0.7);
      margin: 0.5rem 0 0;
    }

    .logout-button {
      background: rgba(255, 255, 255, 0.1);
      color: #ff4444;
    }

    .mat-tab-group {
      background: rgba(30, 30, 30, 0.6);
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      overflow: hidden;
    }

    .tab-content {
      padding: 2rem;
    }

    .activity-actions {
      margin-bottom: 2rem;
      display: flex;
      justify-content: flex-end;
    }

    .create-activity-form {
      margin-bottom: 2rem;
    }

    .full-width {
      width: 100%;
      margin-bottom: 1rem;
    }

    .form-actions {
      display: flex;
      gap: 16px;
      margin-top: 24px;
    }

    .loading-spinner {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 2rem;
    }

    .error-message {
      margin: 1rem 0;
    }

    .empty-state {
      margin: 1rem 0;
    }

    .activities-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1rem;
      margin-top: 1rem;
    }

    .activity-card {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .reports-section {
      padding: 1rem;
    }

    .report-actions {
      display: flex;
      gap: 16px;
      margin: 1rem 0;
    }

    .report-summary {
      background: rgba(255, 255, 255, 0.05);
      padding: 1rem;
      border-radius: 8px;
      margin-top: 1rem;
    }

    // Dialog Styling
    ::ng-deep .admin-activity-dialog {
      .mat-dialog-container {
        padding: 0;
        border-radius: 16px;
        overflow: hidden;
        max-width: 85vw !important;
        max-height: 85vh !important;
        width: 85vw !important;
        height: 85vh !important;
      }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  activities: Activity[] = [];
  loading = false;
  error: string | null = null;
  showCreateForm = false;
  activeTab = 'Manage Activities';
  activityForm: FormGroup;
  reportData: any = null;

  constructor(
    private fb: FormBuilder,
    private activityService: ActivityService,
    private router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {
    this.activityForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      eventId: [null, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    this.loadActivities();
  }

  setActiveTab(tabLabel: string): void {
    this.activeTab = tabLabel;
    if (tabLabel === 'Manage Activities') {
      this.loadActivities();
    }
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
        console.error('Error loading activities:', err);
        this.error = 'Failed to load activities. Please try again.';
        this.loading = false;
      }
    });
  }


  handleCreateActivity(): void {
    // Simple form validation
    if (!this.activityForm.valid) {
      this.snackBar.open('Please fill in all required fields', 'Close', { duration: 3000 });
      return;
    }

    this.loading = true;
    const formData = this.activityForm.value;

    // Create activity data
    const activityData = {
      name: formData.name,
      description: formData.description,
      eventId: parseInt(formData.eventId)
    };

    // Use fetch for simple HTTP request
    fetch(`${environment.apiUrl}/api/activities`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(activityData)
    })
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(result => {
      this.snackBar.open('Activity created successfully!', 'Close', { duration: 3000 });
      this.activityForm.reset();
      this.showCreateForm = false;
      this.loadActivities(); // Reload activities
    })
    .catch(error => {
      console.error('Error creating activity:', error);
      this.snackBar.open('Failed to create activity. Please try again.', 'Close', { duration: 5000 });
    })
    .finally(() => {
      this.loading = false;
    });
  }

  handleLogout(): void {
    // Clear all auth data
    localStorage.clear();
    sessionStorage.clear();
    
    // Navigate to login
    this.router.navigate(['/login']).then(() => {
      window.location.reload();
    });
  }

  viewActivityDetails(activity: Activity): void {
    console.log('Opening activity details dialog:', activity);
    const dialogRef = this.dialog.open(ViewActivityDialogComponent, {
      width: '85vw',
      maxWidth: '900px',
      height: '85vh',
      maxHeight: '750px',
      data: { activity, isAdmin: true },
      panelClass: 'admin-activity-dialog',
      disableClose: false,
      autoFocus: false
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'edit') {
        this.editActivity(activity);
      } else if (result === 'delete') {
        this.deleteActivity(activity);
      }
    });
  }

  editActivity(activity: Activity): void {
    console.log('Edit activity:', activity);
    this.snackBar.open('Edit functionality coming soon!', 'Close', {
      duration: 3000
    });
  }

  deleteActivity(activity: Activity): void {
    console.log('Delete activity:', activity);
    if (confirm(`Are you sure you want to delete "${activity.name}"?`)) {
      this.snackBar.open('Delete functionality coming soon!', 'Close', {
        duration: 3000
      });
    }
  }

  toggleCreateForm(): void {
    this.showCreateForm = !this.showCreateForm;
    if (this.showCreateForm) {
      this.activityForm.reset();
    }
  }

  cancelCreateForm(): void {
    this.showCreateForm = false;
    this.activityForm.reset();
  }


  // Report functionality
  generateActivityReport(): void {
    this.loading = true;
    
    // Calculate report data from activities
    const totalActivities = this.activities.length;
    const activeActivities = this.activities.filter(a => a.status === 'active' || a.status === 'ongoing').length;
    const completedActivities = this.activities.filter(a => a.status === 'completed').length;
    const totalEnrollments = this.activities.reduce((sum, activity) => {
      return sum + (activity.currentParticipants || 0);
    }, 0);

    this.reportData = {
      totalActivities,
      activeActivities,
      completedActivities,
      totalEnrollments
    };

    this.loading = false;
    this.snackBar.open('Activity report generated successfully!', 'Close', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }

  exportToCSV(): void {
    if (!this.activities.length) {
      this.snackBar.open('No activities to export', 'Close', {
        duration: 3000,
        panelClass: ['warning-snackbar']
      });
      return;
    }

    const csvContent = this.generateCSVContent();
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `activities_report_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    this.snackBar.open('CSV exported successfully!', 'Close', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }

  generatePDF(): void {
    if (!this.activities.length) {
      this.snackBar.open('No activities to generate PDF for', 'Close', {
        duration: 3000,
        panelClass: ['warning-snackbar']
      });
      return;
    }

    // Create a simple HTML report
    const reportHtml = this.generateHTMLReport();
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(reportHtml);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
    }
    
    this.snackBar.open('PDF report opened for printing!', 'Close', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }

  private generateCSVContent(): string {
    const headers = ['Activity Name', 'Status', 'Event', 'Judge', 'Start Time', 'End Time', 'Participants'];
    const csvRows = [headers.join(',')];

    this.activities.forEach(activity => {
      const row = [
        `"${activity.name}"`,
        activity.status,
        `"${activity.event?.name || 'N/A'}"`,
        `"${activity.judge?.name || 'N/A'}"`,
        activity.startTime ? new Date(activity.startTime).toLocaleString() : 'N/A',
        activity.endTime ? new Date(activity.endTime).toLocaleString() : 'N/A',
        `${activity.currentParticipants || 0}/${activity.maxParticipants || 0}`
      ];
      csvRows.push(row.join(','));
    });

    return csvRows.join('\n');
  }

  private generateHTMLReport(): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Activities Report</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          h1 { color: #333; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #f2f2f2; }
          .summary { background-color: #f9f9f9; padding: 15px; margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <h1>Activities Report</h1>
        <div class="summary">
          <h2>Summary</h2>
          <p><strong>Total Activities:</strong> ${this.reportData?.totalActivities || 0}</p>
          <p><strong>Active Activities:</strong> ${this.reportData?.activeActivities || 0}</p>
          <p><strong>Completed Activities:</strong> ${this.reportData?.completedActivities || 0}</p>
          <p><strong>Total Enrollments:</strong> ${this.reportData?.totalEnrollments || 0}</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Participants</th>
              <th>Event</th>
              <th>Judge</th>
            </tr>
          </thead>
          <tbody>
            ${this.activities.map(activity => `
              <tr>
                <td>${activity.name}</td>
                <td>${activity.status}</td>
                <td>${activity.startTime ? new Date(activity.startTime).toLocaleString() : 'N/A'}</td>
                <td>${activity.endTime ? new Date(activity.endTime).toLocaleString() : 'N/A'}</td>
                <td>${activity.currentParticipants || 0}/${activity.maxParticipants || 0}</td>
                <td>${activity.event?.name || 'N/A'}</td>
                <td>${activity.judge?.name || 'N/A'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <p><em>Report generated on ${new Date().toLocaleString()}</em></p>
      </body>
      </html>
    `;
  }
}