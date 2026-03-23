import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Content, PaginatedResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private api = `${environment.apiUrl}/content`;
  constructor(private http: HttpClient) {}

  getAll(filters?: any): Observable<PaginatedResponse<Content>> {
    let params = new HttpParams();
    if (filters) Object.keys(filters).forEach(k => { if (filters[k] != null) params = params.set(k, filters[k]); });
    return this.http.get<PaginatedResponse<Content>>(this.api, { params });
  }

  getGallery(page = 1): Observable<Content[]> {
    return this.http.get<Content[]>(`${this.api}/gallery`, {
      params: new HttpParams().set('page', page).set('limit', 20)
    });
  }

  getFeatured(): Observable<Content[]> {
    return this.http.get<Content[]>(`${this.api}/featured`);
  }

  getById(id: string): Observable<Content> {
    return this.http.get<Content>(`${this.api}/${id}`);
  }

  toggleLike(id: string): Observable<{ liked: boolean }> {
    return this.http.post<{ liked: boolean }>(`${this.api}/${id}/like`, {});
  }
}
