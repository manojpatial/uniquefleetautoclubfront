import { Component, HostListener, OnInit } from '@angular/core'
import { Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  menuIcon: boolean = false;
  isScrolled: boolean = false;
  constructor(public api: ApiService,
    private router: Router
  ) { }
  ngOnInit() { }
  showMenuIcon() {
    this.menuIcon = !this.menuIcon;
    console.log(this.menuIcon)
  }
  @HostListener('window:scroll', [])
  onWindowScroll() {
    // Check if the page is scrolled
    if (window.scrollY > 0) {
      this.isScrolled = true;
    } else {
      this.isScrolled = false;
    }
  }
  doUserRedirects() {
    switch (this.api.user.userType) {
      case 'super-admin': {
        this.router.navigate(['/superadmin/dashboard']);
        break;
      }
      case 'admin': {
        this.router.navigate(['/admin/dashboard']);
        break;
      }
      case 'member': {
        this.router.navigate(['/member/dashboard']);
        break;
      }
      case 'seller': {
        this.router.navigate(['/sales-person/dashboard']);
        break;
      }
    }
  }
}
