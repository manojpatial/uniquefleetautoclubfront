import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { apis } from 'src/environments/environment';

@Injectable()
export class DataService {
  private baseUrl = `${apis.baseUrl}/super-admin`;
  contactId = -1;
  contactUpdated: any;
  step = 'personal-info';

  constructor(public http: HttpClient, private router: Router) {
    // Code Here
  }

  navigateWindow(obj: any) {
    this.step = obj.step;
    this.router.navigate(['superadmin/users/' + obj.step], {
      queryParams: { id: obj.id },
      replaceUrl: true,
    });
  }

  getList(params: any): Observable<any> {
    const url = `${this.baseUrl}/users/list`;
    return this.http.get<any>(url, { params });
  }

  getUser(params: any): Observable<any> {
    const url = `${this.baseUrl}/users/detail`;
    return this.http.post<any>(url, params);
  }

  getRolesList(): Observable<any> {
    const url = `${this.baseUrl}/authorization/role-list`;

    return this.http.get<any>(url);
  }
  add(params: any): Observable<any> {
    const url = `${this.baseUrl}/users/add`;
    return this.http.post<any>(url, params);
  }

  update(params: any): Observable<any> {
    const url = `${this.baseUrl}/users/update `;
    return this.http.post<any>(url, params);
  }

  delete(params: any): Observable<any> {
    const url = `${this.baseUrl}/users/delete `;
    return this.http.post<any>(url, params);
  }

  changeStatusToActive(params: any): Observable<any> {
    const url = `${this.baseUrl}/users/activate`;
    return this.http.post<any>(url, params);
  }

  changeStatusToInactive(params: any): Observable<any> {
    const url = `${this.baseUrl}/users/deactivate`;
    return this.http.post<any>(url, params);
  }
  assignPermissions(params: any): Observable<any> {
    const url = `${this.baseUrl}/authorization/assign-permissions `;

    return this.http.post<any>(url, params);
  }
  getPermissionsList(): Observable<any> {
    const url = `${this.baseUrl}/authorization/permission-list`;

    return this.http.get<any>(url);
  }
  rolesList(params: any): Observable<any> {
    const url = `${this.baseUrl}/authorization/role-list`;
    return this.http.get<any>(url, { params });
  }

  assignRoles(params: any): Observable<any> {
    const url = `${this.baseUrl}/authorization/add-user-roles`;

    return this.http.post<any>(url, params);
  }
}
