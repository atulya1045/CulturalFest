import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';

export interface Activity {
  id?: number;
  name: string;
  description: string;
  date: Date;
  time: string;
  location: string;
  maxParticipants: number;
  participantCount?: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  icon: string;
  iconColor?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

@Component({
  selector: 'app-create-activity-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './create-activity-dialog.component.html',
  styleUrl: './create-activity-dialog.component.scss'
})
export class CreateActivityDialogComponent {
  activityForm: FormGroup;
  saving = false;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CreateActivityDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { activity?: Activity }
  ) {
    this.activityForm = this.fb.group({
      name: [data?.activity?.name || '', Validators.required],
      description: [data?.activity?.description || '', Validators.required],
      date: [data?.activity?.date || '', Validators.required],
      time: [data?.activity?.time || '09:00 AM', [Validators.required, Validators.pattern(/^(0?[1-9]|1[0-2]):[0-5][0-9] (AM|PM)$/)]],
      location: [data?.activity?.location || '', Validators.required],
      maxParticipants: [data?.activity?.maxParticipants || 50, [Validators.required, Validators.min(1)]],
      icon: [data?.activity?.icon || 'event', Validators.required],
      status: [data?.activity?.status || 'upcoming', Validators.required]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.activityForm.valid) {
      this.saving = true;
      
      const formValue = this.activityForm.value;
      const activity: Activity = {
        ...formValue,
        id: this.data?.activity?.id || Date.now(), // Mock ID generation
        participantCount: this.data?.activity?.participantCount || 0,
        iconColor: this.getIconColor(formValue.icon),
        createdAt: this.data?.activity?.createdAt || new Date(),
        updatedAt: new Date()
      };

      // Simulate API call
      setTimeout(() => {
        this.saving = false;
        this.dialogRef.close(activity);
      }, 1500);
    }
  }

  private getIconColor(icon: string): string {
    const iconColors: { [key: string]: string } = {
      'event': '#3b82f6',
      'computer': '#6366f1',
      'music_note': '#f59e0b',
      'sports_soccer': '#10b981',
      'school': '#8b5cf6',
      'palette': '#ec4899',
      'lightbulb': '#f59e0b',
      'psychology': '#8b5cf6',
      'theater_comedy': '#ef4444',
      'fitness_center': '#10b981'
    };
    return iconColors[icon] || '#3b82f6';
  }
}
