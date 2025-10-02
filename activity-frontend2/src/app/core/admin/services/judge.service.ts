import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface Judge {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class JudgeService {
  private apiUrl = `${environment.apiUrl}/api/judges`;

  constructor(private http: HttpClient) { }

  getAllJudges(): Observable<Judge[]> {
    return this.http.get<Judge[]>(this.apiUrl);
  }
} 