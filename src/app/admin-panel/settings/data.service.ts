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
  getDetail(params?: any): Observable<any> {
    const url = `${this.baseUrl}/settings/detail`;
    return this.http.get<any>(url);
  }
  add(params: any): Observable<any> {
    const url = `${this.baseUrl}/settings/add`;
    return this.http.post<any>(url, params);
  }

  update(params: any): Observable<any> {
    const url = `${this.baseUrl}/settings/update`;
    return this.http.post<any>(url, params);
  }
}