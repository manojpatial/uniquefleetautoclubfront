import { Component, OnInit } from '@angular/core';
import { DataService } from './data.service';
import { ApiService } from 'src/app/services/api.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-subscription',
  templateUrl: './subscription.component.html',
  styleUrls: ['./subscription.component.scss'],
})
export class SubscriptionComponent implements OnInit {
  isLoading: boolean = true;
  id: number;
  memberDetail: any = null;
  stations: any = [];
  spinnerSVG: string = '/assets/images/rolling-main.svg';
  hasSubscription: boolean = false;
  subscription: any;
  constructor(
    public ds: DataService,
    private route: ActivatedRoute,
    public api: ApiService
  ) {
    this.getDetail();
  }
  ngOnInit(): void { }
  
  getDetail() {
    this.isLoading = true;
    this.ds.getDetail({ id: this.api.user.id }).subscribe((resp: any) => {
      if (resp.success) {
        this.isLoading = false;
        //if (this.api.user.subscription && this.api.user.hasSubscription) {
        if (resp.data.subscription !== null) {
          this.memberDetail = resp.data.subscription;
          this.api.updateUser('subscription', resp.data.subscription);
          this.api.updateUser('hasSubscription', resp.data.hasSubscription);
        }
        //  }
      }
    });
  }
}
