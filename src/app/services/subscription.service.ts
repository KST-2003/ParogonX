import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { SubscriptionPlan, PremiumFeature } from '../models';

@Injectable({ providedIn: 'root' })
export class SubscriptionService {
  private api = `${environment.apiUrl}/subscriptions`;

  constructor(private http: HttpClient) {}

  getPlans(): Observable<{ plans: SubscriptionPlan[]; features: PremiumFeature[] }> {
    return this.http.get<any>(`${this.api}/plans`);
  }

  getMySubscription(): Observable<any> {
    return this.http.get<any>(`${this.api}/me`);
  }

  activateWithPromo(plan: string, promoCode: string): Observable<any> {
    return this.http.post<any>(`${this.api}/activate`, { plan, promoCode });
  }
}
