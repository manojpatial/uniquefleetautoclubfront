import { Component, OnInit } from '@angular/core';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { SuperAdminSidebarService } from './super-admin-sidebar.service';
import { ApiService } from 'src/app/services/api.service';
import { Menu } from 'src/app/interfaces/menu';
import { io } from 'socket.io-client';
import { apis } from '../../../../environments/environment';
import { Router } from '@angular/router';
import { Resp } from 'src/app/interfaces/response';

@Component({
  selector: 'app-super-admin-sidebar',
  templateUrl: './super-admin-sidebar.component.html',
  styleUrls: ['./super-admin-sidebar.component.css'],
  animations: [
    trigger('slide', [
      state('up', style({ height: 0 })),
      state('down', style({ height: '*' })),
      transition('up <=> down', animate(200)),
    ]),
  ],
})
export class SuperAdminSidebarComponent implements OnInit {
  menus: Array<Menu> = [];
  spinnerSVG = '/assets/images/rolling.svg';
  user: any;
  menuState = 'Dashboard';
  subMenuState = '';
  adminUpdatedAt = new Date();
  notification = 0;

  socket: any = '';
  // SOCKET_ENDPOINT: any = `https://python-api.unitedcheerleading.com`

  SOCKET_ENDPOINT: any = `https://synergym-notification-api.codegenio.com`;
  // CHANNEL: any = apis.channel

  constructor(
    public sidebarservice: SuperAdminSidebarService,
    private api: ApiService,
    private router: Router
  ) {
    this.user = this.api.user;
    this.menus = sidebarservice.getMenuList();
    //let currenurl = router.url.split('/');
    // this.menus.forEach((menu) => {
    //   if (menu.submenus) {
    //     const currentUrlLastPart = currenurl[currenurl.length - 1];

    //     const matchUrl = (menuItem) => {
    //       const subItemLink = menuItem.link.includes('/')
    //         ? menuItem.link.split('/').pop()
    //         : menuItem.link;
    //       const currentUrlSplit = currentUrlLastPart.includes('?')
    //         ? currentUrlLastPart.split('?')[0]
    //         : currentUrlLastPart;
    //       return currentUrlSplit === subItemLink;
    //     };

    //     menu.submenus.forEach((subItem) => {
    //       if (matchUrl(subItem)) {
    //         menu.active = true;
    //       }
    //     });
    //   }
    // });

    // this.sidebarservice.getNotificationCount().subscribe(r => {
    //     if (r.success === true) {
    //         this.api.notification.next(r.data)
    //     }
    // })

    // const displayHello = () => {
    //     console.log('hello');

    //     this.sidebarservice.getNotificationCount().subscribe(r => {
    //         if (r.success === true) {
    //             this.notification = r.data
    //         }
    //     })
    // }

    // setInterval(displayHello, 6000)
  }

  getSideBarState() {
    return this.sidebarservice.getSidebarState();
  }
  ngOnInit(): void {
    // this.setupSocketConnection()
    // this.api.notification.subscribe(r => {
    //             this.notification = +r
    //         })
  }

  // setupSocketConnection() {
  //     this.socket = io(this.SOCKET_ENDPOINT)
  //     // this.socket.emit('joinNotification', this.CHANNEL)

  //     this.socket.on('NewSms', (message: any) => {

  //         console.log('new notification---received--with socket', message);

  //         this.api.notification.next(message.counter)

  //     })
  // }

  toggle(currentMenu: Menu) {
    if (currentMenu.type === 'dropdown') {
      this.menus.forEach((element) => {
        if (element === currentMenu) {
          currentMenu.active = !currentMenu.active;
        } else {
          element.active = false;
        }
      });
    }
  }

  toggleSubMenu(parentMenu: Menu, subMenu: Menu) {
    if (subMenu.type === 'dropdown') {
      parentMenu.submenus?.forEach((element) => {
        if (element === subMenu) {
          subMenu.active = !subMenu.active;
        } else {
          element.active = false;
        }
      });
    }
  }

  getState(currentMenu: Menu) {
    if (currentMenu.active) {
      return 'down';
    }
    return 'up';
  }

  hasBackgroundImage() {
    return this.sidebarservice.hasBackgroundImage;
  }

  logOut(): void {
    this.api.logOutSession().subscribe((resp: Resp) => {
      const check = this.api.logOut();
      if (check) {
        // location.reload()
        window.location.href = '/login';
      }
    });
  }

  setStateAsActive(menu: any) {
    this.subMenuState = '';
    this.menuState = menu;
    this.closeAllMenus();
  }

  setStateAsActiveSubmenu(link: any) {
    this.menuState = '';
    this.subMenuState = link;
  }

  closeAllMenus() {
    this.menus.forEach((element) => {
      element.active = false;
    });
  }
}
