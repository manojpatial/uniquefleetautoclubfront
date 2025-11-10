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

  getList(params: any): Observable<any> {
    const url = `${this.baseUrl}/news/list`;
    return this.http.get<any>(url, { params });
  }
  getDetail(params: any): Observable<any> {
    const url = `${this.baseUrl}/news/detail`;
    return this.http.post<any>(url, params);
  }

  add(params: any): Observable<any> {
    const url = `${this.baseUrl}/news/add`;
    return this.http.post<any>(url, params);
  }

  update(params: any): Observable<any> {
    const url = `${this.baseUrl}/news/update`;
    return this.http.post<any>(url, params);
  }

  delete(params: any): Observable<any> {
    const url = `${this.baseUrl}/news/delete `;
    return this.http.post<any>(url, params);
  }

  changeStatusToActive(params: any): Observable<any> {
    const url = `${this.baseUrl}/news/activate`;
    return this.http.post<any>(url, params);
  }

  changeStatusToInactive(params: any): Observable<any> {
    const url = `${this.baseUrl}/news/deactivate`;
    return this.http.post<any>(url, params);
  }

  downloadLogo(id?: number, time?: any) {
    id = id ? id : -1
    return `${apis.baseUrl}/public/subscription-plan/download/logo/${id}`
  }
}
