import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { DataService } from './data.service';
import { IAlertService } from '../../libs/ialert/ialerts.service';
import { ConstantsService } from 'src/app/services/constants.service';
import { Router } from '@angular/router';
import { FormBuilder, FormControl } from '@angular/forms';
import { Resp } from 'src/app/interfaces/response';

@Component({
  selector: 'app-driver-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  sellerDetail: any = {};
  dataStatus = 'fetching';
  referralLinkControl: FormControl;
  referralCodeControl: FormControl;
  isCodeCopied: boolean = false;
  isLinkCopied: boolean = false;
  constructor(
    public api: ApiService,
    public ds: DataService,
    public cs: ConstantsService,
    public alert: IAlertService,
    public router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.referralLinkControl = this.fb.control({ value: '', disabled: true });
    this.referralCodeControl = this.fb.control({ value: '', disabled: true });
    this.ds.dashboardData().subscribe((resp: Resp) => {
      if (resp.success === true) {
        this.sellerDetail = resp.data;
        this.referralCodeControl.setValue(
          this.sellerDetail?.seller?.referralCode
        );
       const referralCode= this.sellerDetail?.seller?.referralCode;

        this.referralLinkControl.setValue(
          `https://unique-fleet.codegenio.com/signup-affiliate?code=${referralCode}`
        );
        this.dataStatus = 'done';
      }
    });
  }
  copyReferralCode(inputField: HTMLInputElement) {
    navigator.clipboard.writeText(inputField.value).then(() => {
      this.isCodeCopied = true;
      setTimeout(() => {
        this.isCodeCopied = false;
      }, 2000);
    });
  }

  copyReferralLink(inputField: HTMLInputElement) {
    navigator.clipboard.writeText(inputField.value).then(() => {
      this.isLinkCopied = true;
      setTimeout(() => {
        this.isLinkCopied = false;
      }, 2000);
    });
  }

  logOut(): void {
    this.api.logOutSession().subscribe((resp: Resp) => {
      const check = this.api.logOut();
      if (check) {
        location.reload();
      }
    });
  }
}
