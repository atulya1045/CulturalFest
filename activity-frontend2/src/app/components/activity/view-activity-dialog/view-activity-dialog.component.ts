import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { CommonModule } from '@angular/common';

export interface Activity {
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
  selector: 'app-view-activity-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule
  ],
  templateUrl: './view-activity-dialog.component.html',
  styleUrl: './view-activity-dialog.component.scss'
})
export class ViewActivityDialogComponent {
  constructor(
    private dialogRef: MatDialogRef<ViewActivityDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { activity: Activity, isAdmin?: boolean }
  ) {}

  getParticipationPercentage(): number {
    return Math.round((this.data.activity.participantCount / this.data.activity.maxParticipants) * 100);
  }

  onClose(): void {
    this.dialogRef.close();
  }

  onEdit(): void {
    this.dialogRef.close('edit');
  }

  onDelete(): void {
    this.dialogRef.close('delete');
  }
}
