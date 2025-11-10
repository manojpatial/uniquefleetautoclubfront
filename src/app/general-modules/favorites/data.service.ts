import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { apis } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private baseUrl = `${apis.baseUrl}/buyer`;

  constructor(public http: HttpClient) {}

  getList(): Observable<any> {
    const url = `${this.baseUrl}/favourites/list`;
    return this.http.get<any>(url);
  }

  delete(params: any): Observable<any> {
    const url = `${this.baseUrl}/favourites/delete`;
    return this.http.post(url, params);
  }

  itemImageUrl(id?: number) {
    id = id ? id : -1;
    return `${apis.baseUrl}/public/jk-base-product-image/download/${id}`;
  }

  ballImageUrl(id?: number) {
    id = id ? id : -1;
    return `${apis.baseUrl}/public/ball-base-product/download/${id}`;
  }
}
