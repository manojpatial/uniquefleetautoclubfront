import { ApiService } from 'src/app/services/api.service'
import { Component, OnInit } from '@angular/core'
import { SalesPersonSidebarService } from './sales-person-shared/sales-person-sidebar/sales-person-sidebar.service'

@Component({
  selector: 'app-sales-person-panel',
  templateUrl: './sales-person.component.html',
  styleUrls: ['./sales-person-panel.component.css']
})
export class SalesPersonComponent implements OnInit {
  firstName: any
  lastName: any
  constructor(public sidebarservice: SalesPersonSidebarService, public api: ApiService) {
    // code here
  }

  ngOnInit() {
    this.firstName = this.api.user.firstName
    this.lastName = this.api.user.lastName
  }

  toggleSidebar() {
    this.sidebarservice.setSidebarState(!this.sidebarservice.getSidebarState())
  }
  toggleBackgroundImage() {
    this.sidebarservice.hasBackgroundImage = !this.sidebarservice.hasBackgroundImage
  }
  getSideBarState() {
    return this.sidebarservice.getSidebarState()
  }

  hideSidebar() {
    this.sidebarservice.setSidebarState(true)
  }
  logOut(): void {
    const check = this.api.logOut()
    if (check) {
      window.location.href = '/login'
    }
  }
}
