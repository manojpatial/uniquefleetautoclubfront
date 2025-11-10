import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { apis } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private baseUrl = `${apis.baseUrl}/member`;

  constructor(public http: HttpClient) {
  }
  getCar(params:any): Observable<any> {
    const url = `${this.baseUrl}/car/list`
    return this.http.get<any>(url, {params})
  }
  add(params: any): Observable<any> {
    const url = `${this.baseUrl}/car/add`;
    return this.http.post<any>(url, params);
  }

  update(params: any): Observable<any> {
    const url = `${this.baseUrl}/`;
    return this.http.post<any>(url, params);
  }
  totaled(params: any): Observable<any> {
    const url = `${this.baseUrl}/car/totaled`;
    return this.http.post<any>(url, params);
  }
  getStations(params?: any): Observable<any> {
    const url = `${apis.baseUrl}/public/plan/detail`
    return this.http.post<any>(url, params)
  }
  getDetail(params?: any): Observable<any> {
    const url = `${this.baseUrl}/user/detail`;
    return this.http.post<any>(url, params);
  }
  getSettings(params?: any): Observable<any> {
    const url = `${apis.baseUrl}/public/settings/detail`
    return this.http.get<any>(url, params)
  }
  downloadLogo(id?: number, time?: any) {
    id = id ? id : -1
    return `${apis.baseUrl}/public/service-station/download/logo/${id}`
  }
  getPlans(): Observable<any> {
    const url = `${apis.baseUrl}/public/plan/list`
    return this.http.get<any>(url)
  }

  subscribePlan(params: any): Observable<any> {
    const url = `${this.baseUrl}/car/subscibe-plan`;
    return this.http.post<any>(url, params);
  }

}