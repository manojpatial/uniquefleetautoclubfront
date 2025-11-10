import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
@Component({
  selector: 'app-member-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  isMenuOpen = false;
  menu: boolean = false;
  isEnabled = false;
  menuIcon: boolean = false;
  isScrolled: boolean = false;
  screenWidth = window.innerWidth;
  constructor(public api: ApiService, private router: Router) {}

  @ViewChild('profileIcon') settingIcon!: ElementRef;
  @ViewChild('profileMenu') settingMenu!: ElementRef;

  ngOnInit() {}
  showMenuIcon() {
    this.menuIcon = !this.menuIcon;
    console.log(this.menuIcon);
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (window.scrollY > 0) {
      this.isScrolled = true;
    } else {
      this.isScrolled = false;
    }
  }

  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    if (this.isMenuOpen) {
      if (
        this.settingIcon.nativeElement.contains(event.target) ||
        this.settingMenu.nativeElement.contains(event.target)
      ) {
        return;
      }
      this.isMenuOpen = false;
    }

    // if (this.menu) {
    //   if (
    //     this.settingNewIcon.nativeElement.contains(event.target) ||
    //     this.settingNewMenu.nativeElement.contains(event.target)
    //   ) {
    //     return;
    //   }
    //   this.menu = false;
    // }
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logOut() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.api.user.id = 0;
    this.router.navigate(['/login']);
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
        this.router.navigate(['/member/home']);
        break;
      }
      case 'seller': {
        this.router.navigate(['/seller/dashboard']);
        break;
      }
    }
  }
}
