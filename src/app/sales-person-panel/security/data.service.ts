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
    // code here
  }

  update(params: any): Observable<any> {
    const url = `${this.baseUrl}/seller-user/update`;
    return this.http.post<any>(url, params);
  }

  getDetail(params?: any): Observable<any> {
    const url = `${this.baseUrl}/seller-user/detail`;
    return this.http.post<any>(url, params);
  }
  getStateList(params?: any): Observable<any> {
    const url = `${apis.baseUrl}/public/state/list`;
    return this.http.get<any>(url, { params });
  }
  changePassword(params: any): Observable<any> {
    const url = `${this.baseUrl}/profile/change-password`

    return this.http.post<any>(url, params)
  }
}