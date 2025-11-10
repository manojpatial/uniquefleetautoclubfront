import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { apis } from 'src/environments/environment';

@Injectable()
export class DataService {
  private baseUrl = `${apis.baseUrl}/seller`;
  constructor(public http: HttpClient, private router: Router) {
    // Code Here
  }

  getbankDetailList(params: any): Observable<any> {
    const url = `${this.baseUrl}/bank-details/list`;
    return this.http.get<any>(url, { params });
  }
  add(params: any): Observable<any> {
    const url = `${this.baseUrl}/bank-details/add`;
    return this.http.post<any>(url, params);
  }

  update(params: any): Observable<any> {
    const url = `${this.baseUrl}/bank-details/update-status`;
    return this.http.post<any>(url, params);
  }

  delete(params: any): Observable<any> {
    const url = `${this.baseUrl}/state/delete `;
    return this.http.post<any>(url, params);
  }

  changeStatusToActive(params: any): Observable<any> {
    const url = `${this.baseUrl}/bank-details/update-status`;
    return this.http.post<any>(url, params);
  }

  changeStatusToInactive(params: any): Observable<any> {
    const url = `${this.baseUrl}/bank-details/update-status`;
    return this.http.post<any>(url, params);
  }
}
