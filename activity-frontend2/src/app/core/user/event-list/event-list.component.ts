import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  template: `
    <div class="event-list-container">
      <h1>Available Events</h1>
      <div class="event-grid">
        <mat-card *ngFor="let event of events" class="event-card">
          <mat-card-header>
            <mat-card-title>{{ event.name }}</mat-card-title>
            <mat-card-subtitle>{{ event.date }}</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <p>{{ event.description }}</p>
            <p><strong>Venue:</strong> {{ event.venue }}</p>
            <p><strong>Time:</strong> {{ event.time }}</p>
          </mat-card-content>
          <mat-card-actions>
            <button mat-raised-button color="primary">Register</button>
            <button mat-button>View Details</button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .event-list-container {
      padding: 20px;
    }
    .event-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }
    .event-card {
      height: 100%;
    }
    mat-card-actions {
      display: flex;
      justify-content: space-between;
      padding: 16px;
    }
  `]
})
export class EventListComponent {
  events = [
    {
      name: 'Annual Sports Meet',
      date: '2024-05-15',
      description: 'Join us for our annual sports meet with various competitions and activities.',
      venue: 'Main Sports Complex',
      time: '9:00 AM - 5:00 PM'
    },
    {
      name: 'Cultural Festival',
      date: '2024-06-20',
      description: 'Experience a day filled with cultural performances and traditional activities.',
      venue: 'Cultural Center',
      time: '10:00 AM - 8:00 PM'
    }
  ];
} 