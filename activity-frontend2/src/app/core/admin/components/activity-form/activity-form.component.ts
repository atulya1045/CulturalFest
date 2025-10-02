import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { ActivityService, Activity } from '../../services/activity.service';
import { EventService, Event } from '../../services/event.service';
import { VenueService, Venue } from '../../services/venue.service';
import { JudgeService, Judge } from '../../services/judge.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-activity-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data.mode === 'create' ? 'Create' : 'Edit' }} Activity</h2>
    <mat-dialog-content>
      <form [formGroup]="activityForm">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Name</mat-label>
          <input matInput formControlName="name" required>
          <mat-error *ngIf="activityForm.get('name')?.hasError('required')">
            Name is required
          </mat-error>
          <mat-error *ngIf="activityForm.get('name')?.hasError('minlength')">
            Name must be at least 3 characters
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" required></textarea>
          <mat-error *ngIf="activityForm.get('description')?.hasError('required')">
            Description is required
          </mat-error>
          <mat-error *ngIf="activityForm.get('description')?.hasError('minlength')">
            Description must be at least 10 characters
          </mat-error>
        </mat-form-field>

        <div class="row">
          <mat-form-field appearance="outline" class="half-width">
            <mat-label>Event</mat-label>
            <mat-select formControlName="eventId" required (selectionChange)="onEventSelected($event)">
              <mat-option [value]="null">Select Event</mat-option>
              <mat-option *ngFor="let event of events" [value]="event.id">
                {{ event.name }}
              </mat-option>
            </mat-select>
            <mat-error *ngIf="activityForm.get('eventId')?.hasError('required')">
              Event is required
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="half-width">
            <mat-label>Venue</mat-label>
            <mat-select formControlName="venueId" (selectionChange)="onVenueSelected($event)">
              <mat-option [value]="null">Select Venue</mat-option>
              <mat-option *ngFor="let venue of venues" [value]="venue.id">
                {{ venue.name }} ({{ venue.location }})
              </mat-option>
            </mat-select>
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Judge</mat-label>
          <mat-select formControlName="judgeId" (selectionChange)="onJudgeSelected($event)">
            <mat-option [value]="null">Select Judge</mat-option>
            <mat-option *ngFor="let judge of judges" [value]="judge.id">
              {{ judge.name }}
            </mat-option>
          </mat-select>
        </mat-form-field>

        <!-- Debug information -->
        <div *ngIf="loading" class="loading">Loading options...</div>
        <div class="debug-info">
          <p>Events loaded: {{ events.length }}</p>
          <p>Venues loaded: {{ venues.length }}</p>
          <p>Judges loaded: {{ judges.length }}</p>
          <p>Selected Event: {{ activityForm.get('eventId')?.value }}</p>
          <p>Selected Venue: {{ activityForm.get('venueId')?.value }}</p>
          <p>Selected Judge: {{ activityForm.get('judgeId')?.value }}</p>
        </div>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-raised-button color="primary" (click)="onSubmit()" [disabled]="activityForm.invalid">
        {{ data.mode === 'create' ? 'Create' : 'Update' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }
    .half-width {
      width: 48%;
      margin-bottom: 16px;
    }
    .row {
      display: flex;
      justify-content: space-between;
      gap: 16px;
    }
    .loading {
      color: #666;
      font-style: italic;
      margin: 10px 0;
    }
    .debug-info {
      margin-top: 20px;
      padding: 10px;
      background: #f5f5f5;
      border-radius: 4px;
      font-size: 12px;
    }
  `]
})
export class ActivityFormComponent implements OnInit {
  activityForm: FormGroup;
  events: Event[] = [];
  venues: Venue[] = [];
  judges: Judge[] = [];
  loading = false;

  constructor(
    private fb: FormBuilder,
    private activityService: ActivityService,
    private eventService: EventService,
    private venueService: VenueService,
    private judgeService: JudgeService,
    private dialogRef: MatDialogRef<ActivityFormComponent>,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: { mode: 'create' | 'edit', activity?: Activity }
  ) {
    this.activityForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      eventId: [null, [Validators.required]],
      venueId: [null],
      judgeId: [null]
    });

    // Subscribe to form value changes for debugging
    this.activityForm.valueChanges.subscribe(values => {
      console.log('Form values changed:', values);
    });
  }

  ngOnInit(): void {
    console.log('Form initialized with mode:', this.data.mode);
    
    // Load options first
    this.loadOptions().then(() => {
      // After options are loaded, set form values if in edit mode
      if (this.data.mode === 'edit' && this.data.activity) {
        console.log('Editing activity:', this.data.activity);
        this.activityForm.patchValue({
          name: this.data.activity.name,
          description: this.data.activity.description,
          eventId: this.data.activity.event?.eventId || null,
          venueId: this.data.activity.venue?.venueId || null,
          judgeId: this.data.activity.judge?.judgeId || null
        });
      }
    });
  }

  async loadOptions(): Promise<void> {
    console.log('Loading options...');
    this.loading = true;
    
    try {
      const [events, venues, judges] = await Promise.all([
        this.eventService.getAllEvents().toPromise(),
        this.venueService.getAllVenues().toPromise(),
        this.judgeService.getAllJudges().toPromise()
      ]);

      console.log('Options loaded:', { events, venues, judges });
      
      this.events = events || [];
      this.venues = venues || [];
      this.judges = judges || [];
      
      this.loading = false;
    } catch (error) {
      console.error('Error loading options:', error);
      this.snackBar.open('Error loading form options', 'Close', { duration: 3000 });
      this.loading = false;
    }
  }

  onSubmit(): void {
    if (this.activityForm.valid) {
      const formValue = this.activityForm.value;
      console.log('Submitting form with values:', formValue);
      
      // Format the data according to backend requirements
      const activityData: Partial<Activity> = {
        name: formValue.name,
        description: formValue.description,
        event: { eventId: formValue.eventId },
        venue: formValue.venueId ? {
          venueId: formValue.venueId,
          name: '',
          location: ''
        } : undefined,
        judge: formValue.judgeId ? { 
          judgeId: formValue.judgeId,
          name: ''
        } : undefined
      };
      
      console.log('Formatted activity data:', activityData);
      
      if (this.data.mode === 'create') {
        this.activityService.createActivity(activityData).subscribe({
          next: () => {
            this.snackBar.open('Activity created successfully', 'Close', { duration: 3000 });
            this.dialogRef.close(true);
          },
          error: (err) => {
            this.snackBar.open('Failed to create activity', 'Close', { duration: 3000 });
            console.error('Error creating activity:', err);
          }
        });
      } else {
        this.activityService.updateActivity(this.data.activity!.activityId, activityData).subscribe({
          next: () => {
            this.snackBar.open('Activity updated successfully', 'Close', { duration: 3000 });
            this.dialogRef.close(true);
          },
          error: (err) => {
            this.snackBar.open('Failed to update activity', 'Close', { duration: 3000 });
            console.error('Error updating activity:', err);
          }
        });
      }
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onEventSelected(event: any): void {
    console.log('Event selected:', event.value);
    this.activityForm.patchValue({ eventId: event.value });
  }

  onVenueSelected(event: any): void {
    console.log('Venue selected:', event.value);
    this.activityForm.patchValue({ venueId: event.value });
  }

  onJudgeSelected(event: any): void {
    console.log('Judge selected:', event.value);
    this.activityForm.patchValue({ judgeId: event.value });
  }
} 