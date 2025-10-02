import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { AuthService } from '../auth/auth.service';

export interface Venue {
  venueId: number;
  name: string;
  location: string;
}

export interface Judge {
  judgeId: number;
  name: string;
}

export interface Event {
  eventId: number;
  name: string;
}

export interface Activity {
  activityId: number;
  name: string;
  description: string;
  startTime?: Date;
  endTime?: Date;
  maxParticipants?: number;
  currentParticipants?: number;
  status?: string;
  event: Event;
  venue?: Venue;
  judge?: Judge;
}

export interface CreateActivityDto {
  name: string;
  description: string;
  eventId: number;
  venueId?: number | null;
  judgeId?: number | null;
}

@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  private apiUrl = `${environment.apiUrl}/api/activities`;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    if (!token) {
      throw new Error('No authentication token available');
    }
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  private handleError(error: any) {
    console.error('An error occurred:', error);
    return throwError(() => error);
  }

  getAllActivities(): Observable<Activity[]> {
    // Try backend endpoint first, fallback to test endpoint
    return this.http.get<Activity[]>(this.apiUrl)
      .pipe(
        catchError((error) => {
          console.error('Main activities endpoint failed, trying test endpoint:', error);
          return this.http.get<Activity[]>(`${environment.apiUrl}/api/test/get-all-activities`);
        }),
        catchError(this.handleError)
      );
  }

  getActivityById(id: number): Observable<Activity> {
    return this.http.get<Activity>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() })
      .pipe(catchError(this.handleError));
  }

  createActivity(activityData: CreateActivityDto): Observable<Activity> {
    return this.http.post<Activity>(this.apiUrl, activityData, { headers: this.getHeaders() })
      .pipe(catchError(this.handleError));
  }

  getEvents(): Observable<Event[]> {
    return this.http.get<Event[]>(`${environment.apiUrl}/api/events`, { headers: this.getHeaders() })
      .pipe(catchError(this.handleError));
  }

  getVenues(): Observable<Venue[]> {
    return this.http.get<Venue[]>(`${environment.apiUrl}/api/venues`, { headers: this.getHeaders() })
      .pipe(catchError(this.handleError));
  }

  getJudges(): Observable<Judge[]> {
    return this.http.get<Judge[]>(`${environment.apiUrl}/api/judges`, { headers: this.getHeaders() })
      .pipe(catchError(this.handleError));
  }

  updateActivity(id: number, activity: Activity): Observable<Activity> {
    return this.http.put<Activity>(`${this.apiUrl}/${id}`, activity, { headers: this.getHeaders() })
      .pipe(catchError(this.handleError));
  }

  deleteActivity(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() })
      .pipe(catchError(this.handleError));
  }
} 