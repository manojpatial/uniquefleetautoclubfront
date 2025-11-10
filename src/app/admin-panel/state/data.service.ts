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

  getstateList(params: any): Observable<any> {
    const url = `${this.baseUrl}/state/list`;
    return this.http.get<any>(url, { params });
  }
  getStateDetail(params: any): Observable<any> {
    const url = `${this.baseUrl}/state/detail`;
    return this.http.post<any>(url, params);
  }

  add(params: any): Observable<any> {
    const url = `${this.baseUrl}/state/add`;
    return this.http.post<any>(url, params);
  }

  update(params: any): Observable<any> {
    const url = `${this.baseUrl}/state/update`;
    return this.http.post<any>(url, params);
  }

  delete(params: any): Observable<any> {
    const url = `${this.baseUrl}/state/delete `;
    return this.http.post<any>(url, params);
  }

  changeStatusToActive(params: any): Observable<any> {
    const url = `${this.baseUrl}/state/activate`;
    return this.http.post<any>(url, params);
  }

  changeStatusToInactive(params: any): Observable<any> {
    const url = `${this.baseUrl}/state/deactivate`;
    return this.http.post<any>(url, params);
  }
}
