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
export class SalesPersonSidebarService {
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
        title: 'Profile',
        link: 'profile',
        icon: 'fa-solid fa-user',
        active: true,
        type: 'simple',
      },
      {
        title: 'Referral History',
        link: 'referral-history/list',
        icon: 'fa-solid fa-clock-rotate-left',
        active: true,
        type: 'simple',
      },
      {
        title: 'Payment History',
        link: 'payment-history/list',
        icon: 'fa-solid fa-clock-rotate-left',
        active: true,
        type: 'simple',
      },
      {
        title: 'Bank Details',
        link: 'bank-details',
        icon: 'fa fa-bank',
        active: true,
        type: 'simple',
      },
      {
        title: 'Withdrawal Requests',
        link: 'withdrawal-request/list',
        icon: 'fa-solid fa-money-bill',
        active: true,
        type: 'simple',
      },
      {
        title: 'Security',
        link: 'security',
        icon: 'fa-solid fa-shield',
        active: true,
        type: 'simple',
      },

      /* {
         title: 'Change Password',
         link: 'change-password',
         icon: 'fas fa-key',
         active: true,
         type: 'simple',
       },*/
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
    if (this.api.user.userType === ConstantsService.SELLER) {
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
