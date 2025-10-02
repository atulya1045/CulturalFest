import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

interface ParticipantActivity {
  id: number;
  participant: {
    id: number;
    username: string;
    name: string;
    email: string;
    phone: string;
    role: string;
    department: string | null;
    collegeName: string;
    createdAt: string;
    updatedAt: string;
  };
  activity: {
    activityId: number;
    name: string;
    description: string;
    event: {
      eventId: number;
      name: string;
      date: string;
      admin: {
        id: number;
        username: string;
        name: string;
        email: string;
        phone: string;
        role: string;
        department: string | null;
        collegeName: string | null;
      };
    };
    venue: {
      venueId: number;
      name: string;
      location: string;
      capacity: number;
    } | null;
    judge: {
      judgeId: number;
      name: string;
      email: string;
      phone: string;
      expertise: string;
    } | null;
  };
}

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  private apiUrl = `${environment.apiUrl}/api/participant-activities`;

  constructor(private http: HttpClient) {}

  getParticipantActivities(activityId: number): Observable<ParticipantActivity[]> {
    return this.http.get<ParticipantActivity[]>(`${this.apiUrl}/activity/${activityId}/participants`)
      .pipe(
        catchError(error => {
          console.error('Error fetching participant activities:', error);
          return throwError(() => new Error('Failed to fetch participant activities'));
        })
      );
  }

  enroll(activityId: number): Observable<ParticipantActivity> {
    return this.http.post<ParticipantActivity>(`${this.apiUrl}/register/${activityId}`, {})
      .pipe(
        catchError(error => {
          console.error('Error enrolling in activity:', error);
          if (error.status === 403) {
            return throwError(() => new Error('You do not have permission to enroll in this activity'));
          } else if (error.status === 409) {
            return throwError(() => new Error('You are already enrolled in this activity'));
          }
          return throwError(() => new Error('Failed to enroll in activity'));
        })
      );
  }

  unenroll(activityId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/unregister/${activityId}`)
      .pipe(
        catchError(error => {
          console.error('Error unenrolling from activity:', error);
          if (error.status === 403) {
            return throwError(() => new Error('You do not have permission to unenroll from this activity'));
          } else if (error.status === 404) {
            return throwError(() => new Error('You are not enrolled in this activity'));
          }
          return throwError(() => new Error('Failed to unenroll from activity'));
        })
      );
  }

  getMyActivities(): Observable<ParticipantActivity[]> {
    return this.http.get<ParticipantActivity[]>(`${this.apiUrl}/my-activities`)
      .pipe(
        catchError(error => {
          console.error('Error fetching my activities:', error);
          return throwError(() => new Error('Failed to fetch your activities'));
        })
      );
  }
} 