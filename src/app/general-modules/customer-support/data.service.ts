import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { apis } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private baseUrl = `${apis.baseUrl}`;
  constructor(private http: HttpClient) {}

  add(params: any): Observable<any> {
    const url = `${this.baseUrl}/buyer/query/save`;
    return this.http.post(url, params);
  }
}
