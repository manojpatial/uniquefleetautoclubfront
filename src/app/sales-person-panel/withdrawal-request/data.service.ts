import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { apis } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private baseUrl = `${apis.baseUrl}/seller`;

  constructor(public http: HttpClient) {
  }
  update(params: any): Observable<any> {
    const url = `${this.baseUrl}/withdrawal-requests/add`;
    return this.http.post<any>(url, params);
  }
  getPaymentList(params: any): Observable<any> {
    const url = `${this.baseUrl}/history/payment`;
    return this.http.get<any>(url, { params });
  }
  getList(params?: any): Observable<any> {
    const url = `${apis.baseUrl}/seller/withdrawal-requests/list`;
    return this.http.get<any>(url, {params});
}
}