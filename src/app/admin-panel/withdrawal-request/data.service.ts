import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { apis } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private baseUrl = `${apis.baseUrl}/admin`;
  constructor(public http: HttpClient) {}
  changeStatusToPaid(params: any): Observable<any> {
    const url = `${this.baseUrl}/withdrawal-requests/approve`;
    return this.http.post<any>(url, params);
  }
  changeStatusToReject(params: any): Observable<any> {
    const url = `${this.baseUrl}/withdrawal-requests/reject`;
    return this.http.post<any>(url, params);
  }
  getList(params: any): Observable<any> {
    const url = `${this.baseUrl}/withdrawal-requests/list`;
    return this.http.get<any>(url, { params });
  }
  getUserDetail(params: any): Observable<any> {
    const url = `${this.baseUrl}/seller-user/detail`;
    return this.http.post<any>(url, params);
  }

}
