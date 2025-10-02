import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-debug',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  template: `
    <div class="debug-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Backend Debug Tools</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="debug-actions">
            <button mat-raised-button color="primary" (click)="testConnection()">
              <mat-icon>wifi</mat-icon>
              Test Connection
            </button>
            <button mat-raised-button color="accent" (click)="createSampleData()">
              <mat-icon>add</mat-icon>
              Create Sample Data
            </button>
            <button mat-raised-button color="warn" (click)="clearData()">
              <mat-icon>clear</mat-icon>
              Clear Data
            </button>
            <button mat-raised-button (click)="getActivities()">
              <mat-icon>list</mat-icon>
              Get Activities
            </button>
          </div>
          <div class="debug-info" *ngIf="debugInfo">
            <h3>Debug Information:</h3>
            <pre>{{ debugInfo }}</pre>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .debug-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    .debug-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 20px;
    }
    .debug-info {
      background: #f5f5f5;
      padding: 16px;
      border-radius: 8px;
      margin-top: 16px;
    }
    pre {
      white-space: pre-wrap;
      word-wrap: break-word;
    }
  `]
})
export class DebugComponent {
  debugInfo: string = '';

  constructor(private snackBar: MatSnackBar) {}

  testConnection(): void {
    this.debugInfo = 'Testing connection...';
    fetch(`${environment.apiUrl}/api/test/db-connection`)
      .then(response => response.text())
      .then(result => {
        this.debugInfo = result;
        this.snackBar.open('Connection test completed', 'Close', { duration: 3000 });
      })
      .catch(error => {
        this.debugInfo = `Connection failed: ${error.message}`;
        this.snackBar.open('Connection test failed', 'Close', { duration: 3000 });
      });
  }

  createSampleData(): void {
    this.debugInfo = 'Creating sample data...';
    fetch(`${environment.apiUrl}/api/test/create-sample-data`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    })
      .then(response => response.text())
      .then(result => {
        this.debugInfo = result;
        this.snackBar.open('Sample data created', 'Close', { duration: 3000 });
      })
      .catch(error => {
        this.debugInfo = `Error: ${error.message}`;
        this.snackBar.open('Failed to create sample data', 'Close', { duration: 3000 });
      });
  }

  clearData(): void {
    this.debugInfo = 'Clearing data...';
    fetch(`${environment.apiUrl}/api/test/clear-data`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    })
      .then(response => response.text())
      .then(result => {
        this.debugInfo = result;
        this.snackBar.open('Data cleared', 'Close', { duration: 3000 });
      })
      .catch(error => {
        this.debugInfo = `Error: ${error.message}`;
        this.snackBar.open('Failed to clear data', 'Close', { duration: 3000 });
      });
  }

  getActivities(): void {
    this.debugInfo = 'Fetching activities...';
    fetch(`${environment.apiUrl}/api/test/get-all-activities`)
      .then(response => response.json())
      .then(activities => {
        this.debugInfo = `Found ${activities.length} activities:\n${JSON.stringify(activities, null, 2)}`;
        this.snackBar.open(`Found ${activities.length} activities`, 'Close', { duration: 3000 });
      })
      .catch(error => {
        this.debugInfo = `Error: ${error.message}`;
        this.snackBar.open('Failed to fetch activities', 'Close', { duration: 3000 });
      });
  }
}
