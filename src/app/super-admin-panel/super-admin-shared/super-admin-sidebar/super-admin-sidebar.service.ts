import { Menu } from 'src/app/interfaces/menu';
import { Injectable } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { ConstantsService } from 'src/app/services/constants.service';
import { apis } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class SuperAdminSidebarService {
  toggled = false;
  _hasBackgroundImage = true;
  completeMenu: Array<Menu> = [];
  userMenu: Array<Menu> = [];
  userId: number;
  constructor(
    public api: ApiService,
    public http: HttpClient,
    private router: Router
  ) {
    const userString: string = localStorage.getItem('user') as string;
    this.userId = JSON.parse(userString)?.id;
    this.completeMenu = [
      {
        title: 'Dashboard',
        link: 'dashboard',
        icon: 'fa-solid fa-gauge',
        active: true,
        type: 'simple',
      },

      {
        title: 'Back Office Users List',
        link: 'users/list',
        icon: 'fas fa-user',
        type: 'simple',
        permissions: 'user-list',
      },
      {
        title: 'User Role',
        link: 'user-roles',
        icon: 'fas fa-users',
        type: 'simple',
        permissions: 'roles',
      },



      {
        title: 'Change Password',
        link: 'change-password',
        icon: 'fas fa-key',
        active: true,
        type: 'simple',
      },
    ];
  }

  toggle() {
    this.toggled = !this.toggled;
  }

  getSidebarState() {
    return this.toggled;
  }

  setSidebarState(state: boolean) {
    this.toggled = state;
  }

  getMenuList() {
    if (this.api.user.userType === ConstantsService.SUPERADMIN) {
      return this.completeMenu;
    }
    return this.userMenu;
  }

  get hasBackgroundImage() {
    return this._hasBackgroundImage;
  }

  set hasBackgroundImage(hasBackgroundImage) {
    this._hasBackgroundImage = hasBackgroundImage;
  }

  getNotificationCount(): Observable<any> {
    const url = `${apis.baseUrl}/admin/notification/count`;
    return this.http.get<any>(url, {});
  }
}
