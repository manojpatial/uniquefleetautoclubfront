import { ApiService } from './../services/api.service'
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router'
import { Component, OnInit, Renderer2 } from '@angular/core'
import { WebsiteService } from '../services/website.service'
import { ConstantsService } from '../services/constants.service'
import { filter } from 'rxjs/operators';

@Component({
    selector: 'app-website',
    templateUrl: './website.component.html',
    styleUrls: ['./website.component.css']
})
export class WebsiteComponent implements OnInit {
    isLoading: boolean
    isHeader: boolean = true
    isFooter: boolean = true

    constructor(
        public web: WebsiteService,
        public api: ApiService,
        public cs: ConstantsService,
        public route: Router,
        public renderer2: Renderer2,
    ) {
        const routeExceptions = [
            '/registration',
            '/login',
            '/forgot-password',
            '/update-profile',
            '/change-password',

        ]

        this.route.events
            .pipe(filter(event => event instanceof NavigationEnd))
            .subscribe(() => {
                let url: any = this.route.url.split('?');
                let verifyEmail: any = this.route.url.split('/');

                if (routeExceptions.indexOf(url[0]) >= 0) {
                    this.isHeader = false;
                    this.isFooter = false;
                } else if (verifyEmail[1] == 'verify-email') {
                    this.isHeader = false;
                    this.isFooter = false;
                }
                else {
                    this.isHeader = true;
                    this.isFooter = true;
                }
            });
    }

    ngOnInit() {
        // if (this.router.url === '/') {
        //     if (this.api.isAuthenticated()) {
        //         const resp = {
        //             data: this.api.user
        //         }
        //         this.api.doUserRedirects(resp, this.router)
        //     } else {
        //         this.router.navigateByUrl('login')
        //     }
        // }
    }
}
