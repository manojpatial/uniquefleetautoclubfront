import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from '../data.service';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-subscription-success',
  templateUrl: './subscription-success.component.html',
  styleUrls: ['./subscription-success.component.scss'],
})
export class SubscriptionSuccessComponent implements OnInit {
  paymentStatus: string = '';
  waiting: boolean = false;
  constructor(
    private route: ActivatedRoute,
    private ds: DataService,
    private alert: IAlertService,
    private api: ApiService,
    private router: Router
  ) {
    this.waiting = true;
    this.route.params.subscribe((params) => {
      if (params.id) {
        const id = params.id;
        this.getUser(id);
      } else {
        this.router.navigateByUrl('404');
      }
    });
  }
  ngOnInit(): void {}

  getUser(id: number) {
    this.waiting = true;
    this.ds.getUser({ id: id }).subscribe((resp) => {
      this.waiting = false;
      if (resp.success) {
        this.api.updateUser('subscription', resp.data.subscription);
        this.api.updateUser('hasSubscription', resp.data.hasSubscription);
      } else {
        this.router.navigateByUrl('404');
        this.alert.error(resp.errors.general);
      }
    });
  }
}
