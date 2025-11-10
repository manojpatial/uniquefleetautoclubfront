import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { apis } from 'src/environments/environment';

@Injectable()
export class DataService {
  private baseUrl = `${apis.baseUrl}/admin`;
  contactId = -1;
  contactUpdated: any;
  cityID: number;
  parentRegion: any = [];
  step = 'personal-info';

  constructor(public http: HttpClient, private router: Router) {
    // Code Here
  }

  getPlansList(params: any): Observable<any> {
    const url = `${this.baseUrl}/subscription-plan/list`;
    return this.http.get<any>(url, { params });
  }

  getServiceStations(): Observable<any> {
    const url = `${apis.baseUrl}/public/service-station/list`;
    return this.http.get<any>(url);
  }

  getPlansDetail(params: any): Observable<any> {
    const url = `${this.baseUrl}/subscription-plan/detail`;
    return this.http.post<any>(url, params);
  }

  add(params: any): Observable<any> {
    const url = `${this.baseUrl}/subscription-plan/add`;
    return this.http.post<any>(url, params);
  }

  update(params: any): Observable<any> {
    const url = `${this.baseUrl}/subscription-plan/update`;
    return this.http.post<any>(url, params);
  }

  delete(params: any): Observable<any> {
    const url = `${this.baseUrl}/subscription-plan/delete `;
    return this.http.post<any>(url, params);
  }

  changeStatusToActive(params: any): Observable<any> {
    const url = `${this.baseUrl}/subscription-plan/activate`;
    return this.http.post<any>(url, params);
  }

  changeStatusToInactive(params: any): Observable<any> {
    const url = `${this.baseUrl}/subscription-plan/deactivate`;
    return this.http.post<any>(url, params);
  }

  downloadLogo(id?: number, time?: any) {
    id = id ? id : -1
    return `${apis.baseUrl}/public/subscription-plan/download/logo/${id}`
  }
}
