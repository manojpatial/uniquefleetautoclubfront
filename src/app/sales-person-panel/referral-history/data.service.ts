import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import Echo from 'laravel-echo';
import { Observable, tap } from 'rxjs';
import { apis } from 'src/environments/environment';

@Injectable()
export class DataService {
  private baseUrl = `${apis.baseUrl}/seller`;
  id = -1;

  constructor(public http: HttpClient, private router: Router) {
    const token = localStorage.getItem('token');
  }

  getReferralList(params: any): Observable<any> {
    const url = `${this.baseUrl}/history/referral`;
    return this.http.get<any>(url, { params });
  }
}
