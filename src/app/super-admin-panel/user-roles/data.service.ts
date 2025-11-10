import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { apis } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private baseUrl = `${apis.baseUrl}/super-admin`;

  constructor(public http: HttpClient) {}
  rolesList(params: any): Observable<any> {
    const url = `${this.baseUrl}/authorization/role-list`;

    return this.http.get<any>(url, { params });
  }

  getPermissionsList(): Observable<any> {
    const url = `${this.baseUrl}/authorization/permission-list`;

    return this.http.get<any>(url);
  }

  addRole(params: any): Observable<any> {
    const url = `${this.baseUrl}/authorization/create-role`;

    return this.http.post<any>(url, params);
  }
  updateRole(params: any): Observable<any> {
    const url = `${this.baseUrl}/authorization/update-role-permission`;

    return this.http.post<any>(url, params);
  }

  deleteRole(params: any): Observable<any> {
    const url = `${this.baseUrl}/authorization/delete-role`;

    return this.http.post<any>(url, params);
  }
}
