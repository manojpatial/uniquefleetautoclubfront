import { Component, OnInit } from '@angular/core';
import { DataService } from './data.service';
import { ApiService } from 'src/app/services/api.service';
import { Router } from '@angular/router';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';

@Component({
  selector: 'app-subscription',
  templateUrl: './subscription.component.html',
  styleUrls: ['./subscription.component.scss'],
})
export class SubscriptionComponent implements OnInit {
  planList: any = [];
  isLoading: boolean = true;
  inprogress: any = [];
  constructor(
    private ds: DataService,
    private api: ApiService,
    private router: Router,
    public alert: IAlertService
  ) { }
  ngOnInit(): void {
    this.ds.getPlans().subscribe((resp: any) => {
      if (resp.success) {
        this.isLoading = false;
        this.planList = resp.data;
        for (let i = 0; i < this.planList.length; i++) {
          this.inprogress[i] = false;
        }
      }
    });
  }
  
  subscribe(id: number, i: number) {
    if (!this.checkPlanExist(id)) {
      if (this.api.isAuthenticated() && this.api.user.userType == 'member') {
        this.inprogress[i] = true;
        const params = {
          planId: id,
        };
        this.ds.subscribe(params).subscribe((resp: any) => {
          this.inprogress[i] = false;
          if (resp.success) {
            window.location.href = resp.data;
          }
        });
      } else {
        if(!this.api.isAuthenticated()){
          this.router.navigate(['./login']);
        }
        else{
          this.alert.error('You need to be logged in as member in oder to subscribe!')
        }
        
      }
    }
  }
  checkPlanExist(id: any) {
    if (
      this.api.user &&
      this.api.user.hasSubscription &&
      this.api.user.subscription
    ) {
      if (this.api.user.subscription.planId == id) {
        return true;
      }
    }
    return false;
  }
}
