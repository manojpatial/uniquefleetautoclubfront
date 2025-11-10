import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { apis } from '../../../environments/environment';

@Injectable()
export class DataService {
  private baseUrl = `${apis.baseUrl}/public`;
  private data = new BehaviorSubject<Array<any>>([{ fetching: true }]);
  data$ = this.data.asObservable();

  constructor(public http: HttpClient) {}

  contactUs(params): Observable<any> {
    const url = `${this.baseUrl}/contact-us/add`;
    return this.http.post<any>(url, params);
  }
  add(params: any): Observable<any> {
    const url = `${this.baseUrl}/testimonial/add`;
    return this.http.post<any>(url, params);
  }
  downloadLogo(id?: number, time?: any) {
    id = id ? id : -1
    return `${apis.baseUrl}/public/testimonial/download/image/${id}`
  }
}
