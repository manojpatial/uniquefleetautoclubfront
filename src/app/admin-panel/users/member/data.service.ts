import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { apis } from 'src/environments/environment';

@Injectable()
export class DataService {
  private baseUrl = `${apis.baseUrl}/admin/member-user`;
  contactId = -1;
  contactUpdated: any;
  cityID: number;
  parentRegion: any = [];
  step = 'personal-info';

  constructor(public http: HttpClient, private router: Router) {
    // Code Here
  }
  getList(params: any): Observable<any> {
    const url = `${this.baseUrl}/list`;
    return this.http.get<any>(url, { params });
  }

  getUserDetail(params: any): Observable<any> {
    const url = `${this.baseUrl}/detail`;
    return this.http.post<any>(url, params);
  }

  add(params: any): Observable<any> {
    const url = `${this.baseUrl}/user/add `;
    return this.http.post<any>(url, params);
  }

  update(params: any): Observable<any> {
    const url = `${this.baseUrl}/update `;
    return this.http.post<any>(url, params);
  }

  delete(params: any): Observable<any> {
    const url = `${this.baseUrl}/delete `;
    return this.http.post<any>(url, params);
  }
  getStateList(params?: any): Observable<any> {
    const url = `${apis.baseUrl}/public/state/list`;
    return this.http.get<any>(url, {params});
}
  changeStatusToActive(params: any): Observable<any> {
    const url = `${this.baseUrl}/activate`;
    return this.http.post<any>(url, params);
  }

  changeStatusToInactive(params: any): Observable<any> {
    const url = `${this.baseUrl}/deactivate`;
    return this.http.post<any>(url, params);
  }

  userImgDownload(id: number) {
    id = id ? id : -1;
    return `${apis.baseUrl}/public/user/download/${id}`;
  }
}
