import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { Login } from 'src/app/models/login';
import { ApiService } from 'src/app/services/api.service';
import { DataService } from './data.service';

@Component({
  selector: 'app-member-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent implements OnInit {
  inprogress: boolean = false;
  changePasswordForm: FormGroup;
  oldPass: any;
  newPass: any;
  conPass: any;
  dataService: any;
  registrationError: any;

  constructor(
    private api: ApiService,
    private router: Router,
    private fb: FormBuilder,
    public ui: UIHelpers,
    public alert: IAlertService,
    private route: ActivatedRoute,
    private ds: DataService
  ) {}
  ngOnInit() {
    this.changePasswordForm = this.fb.group({
      oldPassword: new FormControl(null, [Validators.required]),
      newPassword: new FormControl(null, [Validators.required]),
      newPassword_confirmation: new FormControl(null, [Validators.required]),
    });
  }

  get g() {
    return this.changePasswordForm.controls;
  }

  changePassword(data: any) {
    this.inprogress = true;
    this.oldPass = this.changePasswordForm.controls?.['oldPassword'].value;
    this.newPass = this.changePasswordForm.controls?.['newPassword'].value;
    this.conPass =
      this.changePasswordForm.controls?.['newPassword_confirmation'].value;

    if (data.status === 'INVALID') {
      this.alert.error('Please fill-in valid data in all fields & try again.');
      this.inprogress = false;

      return;
    } else if (this.newPass !== this.conPass) {
      this.alert.error('New Password and Confirm Password do not match');
      this.inprogress = false;
      return;
    } else if (this.newPass === this.conPass) {
      if (this.newPass === this.oldPass) {
        this.alert.error('New and Old password cannot be same');
        this.inprogress = false;
        return;
      }
    }

    this.ds.changePassword(data.value).subscribe((resp: any) => {
      this.inprogress = false;
      if (resp.success == false) {
        console.log(resp);

        this.registrationError = resp.errors.general;
        if (resp.errors.general === 'Old password did no match') {
          this.alert.error('Incorrect Old Password');
        }
        return;
      }
      this.alert.success('Password Changed Successfully');
      this.router.navigate(['/member/subscription']);
    });
  }
}
