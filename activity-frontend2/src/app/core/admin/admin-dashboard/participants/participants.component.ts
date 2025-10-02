import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { ActivityService, Activity } from '../../services/activity.service';

interface Participant {
  id: number;
  name: string;
  email: string;
  phone: string;
}

@Component({
  selector: 'app-participants',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatTableModule
  ],
  templateUrl: './participants.component.html',
  styleUrls: ['./participants.component.scss']
})
export class ParticipantsComponent implements OnInit {
  participants: Participant[] = [];
  loading = false;
  error: string | null = null;
  displayedColumns: string[] = ['name', 'email', 'phone', 'actions'];

  constructor(
    private activityService: ActivityService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadParticipants();
  }

  loadParticipants(): void {
    this.loading = true;
    this.error = null;
    // TODO: Replace with actual participants API call when available
    this.participants = [
      { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '987-654-3210' }
    ];
    this.loading = false;
  }

  goBack(): void {
    this.router.navigate(['/admin']);
  }

  viewParticipantDetails(participant: Participant): void {
    if (participant && participant.id) {
      this.router.navigate(['/admin/participants', participant.id]);
    } else {
      this.snackBar.open('Invalid participant data', 'Close', {
        duration: 5000,
        panelClass: ['error-snackbar']
      });
    }
  }
} 