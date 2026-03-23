import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { WipeStatus } from '../models';

@Injectable({ providedIn: 'root' })
export class WipeService {
  private api = `${environment.apiUrl}/wipes`;

  constructor(private http: HttpClient) {}

  getStatus(): Observable<WipeStatus> {
    return this.http.get<WipeStatus>(`${this.api}/status`);
  }

  useWipe(contentId: string, photoIndex: number): Observable<any> {
    return this.http.post<any>(`${this.api}/use`, { contentId, photoIndex });
  }
}
