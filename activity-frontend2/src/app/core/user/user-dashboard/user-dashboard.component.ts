import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterModule],
  template: `
    <div class="dashboard-container">
      <div class="dashboard-background">
        <div class="tech-grid"></div>
        <div class="tech-grid"></div>
        <div class="tech-grid"></div>
      </div>
      <div class="dashboard-content">
        <div class="dashboard-header">
          <h1>User Dashboard</h1>
          <p>Welcome to your personalized dashboard</p>
        </div>
        <div class="card-grid">
          <mat-card class="dashboard-card">
            <div class="card-icon">
              <mat-icon>event</mat-icon>
            </div>
            <mat-card-header>
              <mat-card-title>My Events</mat-card-title>
              <mat-card-subtitle>Manage your events</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>View and manage your registered events, check schedules, and get updates</p>
            </mat-card-content>
            <mat-card-actions>
              <button mat-raised-button color="primary" class="action-button">
                <mat-icon>arrow_forward</mat-icon>
                View Events
              </button>
            </mat-card-actions>
          </mat-card>

          <mat-card class="dashboard-card">
            <div class="card-icon">
              <mat-icon>sports</mat-icon>
            </div>
            <mat-card-header>
              <mat-card-title>My Activities</mat-card-title>
              <mat-card-subtitle>Track your activities</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Monitor your activities, view progress, and manage your participation</p>
            </mat-card-content>
            <mat-card-actions>
              <button mat-raised-button color="primary" class="action-button">
                <mat-icon>arrow_forward</mat-icon>
                View Activities
              </button>
            </mat-card-actions>
          </mat-card>

          <mat-card class="dashboard-card">
            <div class="card-icon">
              <mat-icon>person</mat-icon>
            </div>
            <mat-card-header>
              <mat-card-title>My Profile</mat-card-title>
              <mat-card-subtitle>Manage your account</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Update your personal information, preferences, and account settings</p>
            </mat-card-content>
            <mat-card-actions>
              <button mat-raised-button color="primary" class="action-button">
                <mat-icon>arrow_forward</mat-icon>
                View Profile
              </button>
            </mat-card-actions>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
      position: relative;
      overflow: hidden;
    }

    .dashboard-background {
      position: absolute;
      width: 100%;
      height: 100%;
      z-index: 0;
    }

    .tech-grid {
      position: absolute;
      width: 100%;
      height: 100%;
      background-image: 
        linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
      background-size: 20px 20px;
      animation: gridMove 20s linear infinite;
    }

    .tech-grid:nth-child(2) {
      background-size: 40px 40px;
      animation-delay: -10s;
    }

    .tech-grid:nth-child(3) {
      background-size: 60px 60px;
      animation-delay: -15s;
    }

    @keyframes gridMove {
      0% { transform: translateY(0) translateX(0); }
      100% { transform: translateY(-20px) translateX(-20px); }
    }

    .dashboard-content {
      position: relative;
      z-index: 1;
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .dashboard-header {
      text-align: center;
      margin-bottom: 2rem;
      color: white;
    }

    .dashboard-header h1 {
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
      background: linear-gradient(45deg, #4a90e2, #357abd);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .dashboard-header p {
      font-size: 1.1rem;
      color: rgba(255, 255, 255, 0.8);
    }

    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-top: 2rem;
    }

    .dashboard-card {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 10px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
      backdrop-filter: blur(10px);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .dashboard-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
    }

    .card-icon {
      display: flex;
      justify-content: center;
      margin: 1rem 0;
    }

    .card-icon mat-icon {
      font-size: 2.5rem;
      width: 2.5rem;
      height: 2.5rem;
      color: #4a90e2;
    }

    mat-card-header {
      text-align: center;
      margin-bottom: 1rem;
    }

    mat-card-title {
      font-size: 1.5rem;
      font-weight: 600;
      color: #1a1a2e;
    }

    mat-card-subtitle {
      color: #666;
    }

    mat-card-content {
      color: #444;
      line-height: 1.6;
    }

    .action-button {
      width: 100%;
      padding: 0.8rem;
      font-size: 1rem;
      font-weight: 500;
      background: linear-gradient(45deg, #4a90e2, #357abd);
      border: none;
      border-radius: 4px;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      transition: all 0.3s ease;
    }

    .action-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(74, 144, 226, 0.3);
    }

    .action-button mat-icon {
      font-size: 1.2rem;
      width: 1.2rem;
      height: 1.2rem;
    }
  `]
})
export class UserDashboardComponent {} 