import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

export interface Activity {
  activityId: number;
  name: string;
  description: string;
  startTime?: Date;
  endTime?: Date;
  maxParticipants?: number;
  currentParticipants?: number;
  status?: string;
  event: {
    eventId: number;
    name?: string;
  };
  venue?: {
    venueId: number;
    name: string;
    location: string;
  };
  judge?: {
    judgeId: number;
    name?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  private apiUrl = `${environment.apiUrl}/api/activities`;

  constructor(private http: HttpClient) { }

  private handleError(error: any) {
    console.error('An error occurred:', error);
    return throwError(() => error);
  }

  getAllActivities(): Observable<Activity[]> {
    // Use test endpoint that works without authentication
    return this.http.get<Activity[]>(`${environment.apiUrl}/api/test/get-all-activities`)
      .pipe(
        map((activities: any[]) => {
          // Transform backend format to frontend format
          return activities.map(activity => ({
            activityId: activity.activityId,
            name: activity.name,
            description: activity.description,
            startTime: activity.startTime ? new Date(activity.startTime) : undefined,
            endTime: activity.endTime ? new Date(activity.endTime) : undefined,
            maxParticipants: activity.maxParticipants,
            currentParticipants: activity.currentParticipants,
            status: activity.status,
            event: activity.event,
            venue: activity.venue,
            judge: activity.judge
          }));
        }),
        catchError(this.handleError)
      );
  }

  getActivityById(id: number): Observable<Activity> {
    return this.http.get<Activity>(`${environment.apiUrl}/api/test/get-activity/${id}`)
      .pipe(catchError(this.handleError));
  }

  createActivity(activity: Partial<Activity>): Observable<Activity> {
    return this.http.post<Activity>(`${environment.apiUrl}/api/test/create-activity`, activity)
      .pipe(catchError(this.handleError));
  }

  updateActivity(id: number, activity: Partial<Activity>): Observable<Activity> {
    return this.http.post<Activity>(`${environment.apiUrl}/api/test/update-activity/${id}`, activity)
      .pipe(catchError(this.handleError));
  }

  deleteActivity(id: number): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/api/test/delete-activity/${id}`, {})
      .pipe(catchError(this.handleError));
  }
} 