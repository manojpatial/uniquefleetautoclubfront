import { ApiService } from 'src/app/services/api.service';
import { Component, OnInit } from '@angular/core';
import { SuperAdminSidebarService } from './super-admin-shared/super-admin-sidebar/super-admin-sidebar.service';

@Component({
  selector: 'app-admin-panel',
  templateUrl: './super-admin-panel.component.html',
  styleUrls: ['./super-admin-panel.component.css'],
})
export class SuperAdminPanelComponent implements OnInit {
  firstName: any;
  lastName: any;
  constructor(
    public sidebarservice: SuperAdminSidebarService,
    public api: ApiService
  ) {
    // code here
  }

  ngOnInit() {
    this.firstName = this.api.user.firstName;
    this.lastName = this.api.user.lastName;
  }

  toggleSidebar() {
    this.sidebarservice.setSidebarState(!this.sidebarservice.getSidebarState());
  }
  toggleBackgroundImage() {
    this.sidebarservice.hasBackgroundImage =
      !this.sidebarservice.hasBackgroundImage;
  }
  getSideBarState() {
    return this.sidebarservice.getSidebarState();
  }

  hideSidebar() {
    this.sidebarservice.setSidebarState(true);
  }
  logOut(): void {
    const check = this.api.logOut();
    if (check) {
      window.location.href = '/login';
    }
  }
}
