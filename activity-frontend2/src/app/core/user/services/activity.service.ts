import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../auth/auth.service';
import { map, catchError, retry, retryWhen, delay, take } from 'rxjs/operators';
import { of } from 'rxjs';

export interface Activity {
  id: number;
  name: string;
  description: string;
  startTime?: string;
  endTime?: string;
  maxParticipants?: number;
  currentParticipants?: number;
  status?: string;
  event?: {
    id: number;
    name: string;
  };
  venue?: {
    id: number;
    name: string;
    location: string;
  };
  judge?: {
    id: number;
    name: string;
  };
}

export interface ParticipantActivity {
  id: number;
  participant: {
    id: number;
    name: string;
  };
  activity: Activity;
}

@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  private apiUrl = `${environment.apiUrl}/api/activities`;
  private participantApiUrl = `${environment.apiUrl}/api/participant-activities`;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  getAllActivities(): Observable<Activity[]> {
    console.log('Fetching activities from:', `${environment.apiUrl}/api/activities`);
    
    // Try main endpoint first with retry logic, fallback to test endpoint
    return this.http.get<any[]>(`${environment.apiUrl}/api/activities`)
      .pipe(
        retry(3), // Retry up to 3 times
        map((activities: any[]) => {
          console.log('Main endpoint response:', activities);
          return this.transformActivities(activities);
        }),
        catchError((error) => {
          console.error('Main activities endpoint failed, trying test endpoint:', error);
          // Fallback to test endpoint with retry
          return this.http.get<any[]>(`${environment.apiUrl}/api/test/get-all-activities`)
            .pipe(
              retry(2), // Retry test endpoint 2 times
              map((activities: any[]) => {
                console.log('Test endpoint response:', activities);
                return this.transformActivities(activities);
              }),
              catchError((testError) => {
                console.error('Both endpoints failed:', testError);
                // Return empty array instead of throwing error
                console.log('Returning empty activities array due to backend error');
                return of([]);
              })
            );
        })
      );
  }

  private transformActivities(activities: any[]): Activity[] {
    if (!activities || activities.length === 0) {
      return [];
    }
    
    return activities.map(activity => ({
      id: activity.activityId || activity.id,
      name: activity.name,
      description: activity.description,
      event: activity.event ? {
        id: activity.event.eventId || activity.event.id,
        name: activity.event.name
      } : undefined,
      venue: activity.venue ? {
        id: activity.venue.venueId || activity.venue.id,
        name: activity.venue.name,
        location: activity.venue.location
      } : undefined,
      judge: activity.judge ? {
        id: activity.judge.judgeId || activity.judge.id,
        name: activity.judge.name
      } : undefined,
      startTime: activity.startTime,
      endTime: activity.endTime,
      status: activity.status,
      maxParticipants: activity.maxParticipants,
      currentParticipants: activity.currentParticipants
    }));
  }

  getActivityById(id: number): Observable<Activity> {
    return this.http.get<Activity>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  enrollInActivity(activityId: number): Observable<any> {
    return this.http.post(`${this.participantApiUrl}/register/${activityId}`, {}, { headers: this.getHeaders() });
  }

  checkEnrollment(activityId: number): Observable<boolean> {
    const userId = this.authService.getCurrentUserId();
    if (!userId) {
      return new Observable<boolean>(observer => {
        observer.next(false);
        observer.complete();
      });
    }

    return this.http.get<ParticipantActivity[]>(`${this.participantApiUrl}/activity/${activityId}`, { headers: this.getHeaders() })
      .pipe(
        map(participants => participants.some(pa => pa.participant.id === userId))
      );
  }
} 