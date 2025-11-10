import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from '../data.service';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { ApiService } from 'src/app/services/api.service';


@Component({
  selector: 'app-subscription-cancel',
  templateUrl: './subscription-cancel.component.html',
  styleUrls: ['./subscription-cancel.component.scss']
})
export class SubscriptionCancelComponent implements OnInit {
  paymentStatus: string = ''
  waiting: boolean = false
  constructor(private route: ActivatedRoute, private ds: DataService, private alert: IAlertService, private api: ApiService, private router: Router) {
    // this.waiting = true
    // this.route.params.subscribe(params => {
    //   if (params.id) {
    //     const id = params.id;
    //     this.getUser(id)
    //   }
    //   else {
    //     this.router.navigateByUrl('404')
    //   }
    // });
  }
  ngOnInit(): void {
  }

}
