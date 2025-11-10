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
    const url = `${this.baseUrl}/testimonial/list`;
    return this.http.get<any>(url, { params });
  }
  getDetail(params: any): Observable<any> {
    const url = `${this.baseUrl}/testimonial/detail`;
    return this.http.get<any>(url, { params });
  }

  add(params: any): Observable<any> {
    const url = `${this.baseUrl}/testimonial/add`;
    return this.http.post<any>(url, params);
  }

  update(params: any): Observable<any> {
    const url = `${this.baseUrl}/testimonial/update`;
    return this.http.post<any>(url, params);
  }

  delete(params: any): Observable<any> {
    const url = `${this.baseUrl}/testimonial/delete `;
    return this.http.post<any>(url, params);
  }

  changeStatusToActive(params: any): Observable<any> {
    const url = `${this.baseUrl}/testimonial/activate`;
    return this.http.post<any>(url, params);
  }

  changeStatusToInactive(params: any): Observable<any> {
    const url = `${this.baseUrl}/testimonial/deactivate`;
    return this.http.post<any>(url, params);
  }
  changeStatusToApprove(params: any): Observable<any> {
    const url = `${this.baseUrl}/testimonial/approve`;
    return this.http.post<any>(url, params);
  }

  changeStatusToReject(params: any): Observable<any> {
    const url = `${this.baseUrl}/testimonial/reject`;
    return this.http.post<any>(url, params);
  }

  downloadLogo(id?: number, time?: any) {
    id = id ? id : -1
    return `${apis.baseUrl}/public/testimonial/download/image/${id}`
  }
}
