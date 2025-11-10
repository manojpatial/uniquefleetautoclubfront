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
    const url = `${this.baseUrl}/bank-details/list`;
    return this.http.get<any>(url, { params });
  }

  getUserDetail(params: any): Observable<any> {
    const url = `${this.baseUrl}/seller-user/detail`;
    return this.http.post<any>(url, params);
  }
}
