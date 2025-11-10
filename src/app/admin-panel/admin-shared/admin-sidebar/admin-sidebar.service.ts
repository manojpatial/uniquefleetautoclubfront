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
export class AdminSidebarService {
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
        permissions: 'dashboard'
      },
      {
        title: 'User Management',
        icon: 'fas fa-user',
        active: false,
        type: 'dropdown',
        submenus: [
          {
            title: 'Members',
            link: 'members',
            type: 'simple',
            permissions: 'member-user-list'
          },
          {
            title: 'Sale Persons',
            link: 'sale-persons',
            type: 'simple',
            permissions: 'seller-user-list'
          },
          // {
          //   title: 'Sub Admins',
          //   link: 'sub-admin',
          //   type: 'simple',
          //   permissions: 'seller-user-list'
          // },
        ],
      },

      {
        title: 'Service Stations',
        link: 'service-stations',
        icon: 'fa-solid fa-house',
        active: true,
        type: 'simple',
        permissions: 'service-station-list'
      },

      {
        title: 'Plans',
        link: 'plans',
        icon: 'fa-regular fa-credit-card',
        active: true,
        type: 'simple',
        permissions: 'subscription-plan-list'
      },
      {
        title: 'State',
        link: 'state',
        icon: 'fa-regular fa-s',
        active: true,
        type: 'simple',
        permissions: 'state-list'
      },
      {
        title: 'Settings',
        link: 'settings/detail',
        icon: 'fa fa-cog',
        active: true,
        type: 'simple',
        permissions: 'settings-detail'
      },
      {
        title: 'News',
        link: 'news/list',
        icon: 'fa-regular fas fa-newspaper',
        active: true,
        type: 'simple',
        permissions: 'news-list'
      },
      {
        title: 'Testimonial Management',
        link: 'testimonial/list',
        icon: 'fas fa-user',
        active: true,
        type: 'simple',
        permissions: 'testimonial-list'
      },
      {
        title: 'Content Management',
        icon: 'fas fa-pen-to-square',
        active: false,
        type: 'dropdown',
        permissions: 'page-detail',
        submenus: [
          {
            title: 'About Us',
            link: 'about-us',
            type: 'simple',
            permissions: 'aboutus-detail'
          },
          {
            title: 'Affiliate Program',
            link: 'affiliate-program',
            type: 'simple',
            permissions: 'page-detail'
          },
          {
            title: 'Faqs',
            link: 'faqs',
            type: 'simple',
            permissions: 'page-detail'
          },
          {
            title: 'Privacy Policy',
            link: 'privacy-policy',
            type: 'simple',
            permissions: 'page-detail'
          },
          {
            title: 'Terms of Service',
            link: 'terms-of-service',
            type: 'simple',
            permissions: 'page-detail'
          },
          // {
          //   title: 'Testimonials',
          //   link: 'testimonial-management',
          //   type: 'simple',
          //   // permissions: 'seller-user-list'
          // },

        ],
      },

      {
        title: 'Random Users Inquiries',
        link: 'contact-us-inquiries',
        icon: 'fa-solid fa-comment-dots',
        active: true,
        type: 'simple',
        permissions: 'contact-us-list'
      },
      {
        title: 'Registered Users Inquiries',
        link: 'random-user-inquiries',
        icon: 'fa-solid fa-comment-dots',
        active: true,
        type: 'simple',
        permissions: 'contact-us-user-list'
      },
      {
        title: 'Email',
        link: 'send-email',
        icon: 'fa-solid fa-envelope',
        active: true,
        type: 'simple',
        permissions: 'send-email'
      },
      {
        title: 'Change Password',
        link: 'change-password',
        icon: 'fas fa-key',
        active: true,
        type: 'simple',
        permissions: 'change-password'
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
    if (this.api.user.userType === ConstantsService.ADMIN) {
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
