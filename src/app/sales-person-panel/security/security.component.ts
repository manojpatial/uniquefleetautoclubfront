import { Component, OnInit, TemplateRef } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  FormControl,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { ApiService } from 'src/app/services/api.service';
import { ConstantsService } from 'src/app/services/constants.service';
import { DataService } from './data.service';
import * as moment from 'moment';
import { BreadCrum } from 'src/app/interfaces/breadCrum';
import { Resp } from 'src/app/interfaces/response';
@Component({
  selector: 'app-security',
  templateUrl: './security.component.html',
  styleUrls: ['./security.component.scss']
})
export class SecurityComponent implements OnInit {
  cs = ConstantsService;
  isRequired = false;
  inprogress: boolean = false;
  id: any = -1;
  currentData = new Date
  isLoading: boolean = true;
  dataForm: FormGroup;
  changePasswordForm: FormGroup;
  dataStatus = 'fetching';
  user: any = {};
  stateList: any = []
  detail: any = [];
  isSaved: boolean = false;
  oldPass: any;
  newPass: any;
  conPass: any;
  registrationError: string;
  waiting: {
    save: boolean;
  };
  breadCrum: Array<BreadCrum> = [
    {
      link: '/sales-person/security',
      value: 'Security',
    },
  ];
  filters = {
    status: 'Active',
    orderBy: 'name',
    order: 'ASC',
  };
  saveLoading = false;
  modalRef: BsModalRef;

  constructor(
    public ds: DataService,
    private alert: IAlertService,
    private fb: FormBuilder,
    public route: ActivatedRoute,
    private router: Router,
    public ui: UIHelpers,
    private ac: ActivatedRoute,
    private ms: BsModalService,
    private api: ApiService
  ) {
    this.waiting = {
      save: false,
    };

    this.dataForm = this.fb.group({
      firstName: new FormControl({ value: null, }, [Validators.required]),
      lastName: new FormControl({ value: null, }, [Validators.required]),
      email: new FormControl({ value: null, }, [Validators.required]),
      phone: new FormControl(null, [Validators.required]),
      city: new FormControl(null, [Validators.required]),
      zip: new FormControl(null, [Validators.required]),
      stateId: new FormControl(null, [Validators.required]),

      referralRate: new FormControl(null, [Validators.required, Validators.min(1), Validators.max(999999.99)]),
    });
    this.changePasswordForm = this.fb.group({
      oldPassword: new FormControl(null, [Validators.required]),
      newPassword: new FormControl(null, [Validators.required]),
      newPassword_confirmation: new FormControl(null, [Validators.required]),
    });
  }
  ngOnInit() {
    this.user = JSON.parse(localStorage.getItem('user') as string);
    this.getDetail(this.user.id);
    window.scrollTo({ top: 0, behavior: 'smooth' })
    this.getStateList()
  }


  get g() {
    return this.dataForm.controls;
  }
  get c() {
    return this.changePasswordForm.controls;
  }
  getStateList() {
    this.ds.getStateList().subscribe((resp: any) => {
      if (resp.success === true) {
        if (resp.data !== null) {
          this.stateList = resp?.data || [];
        }
      }
    });
  }
  getDetail(id: number) {
    this.isLoading = true;
    this.ds.getDetail({ id: id }).subscribe((resp: any) => {
      if (resp.success === true) {
        this.isLoading = false;
        if (resp.data !== null) {
          this.detail = resp?.data || [];
          this.dataForm.patchValue(this.detail);
          const referralRate = this.detail.seller?.referralRate;
          this.dataForm.get('referralRate')?.patchValue(referralRate);
        }
      }
    });
  }


  cancel() {
    this.router.navigate(['/dashboard']);
  }

  cancelModal(f: any) {
    this.modalRef.hide()
    this.oldPass = ''
    this.newPass = ''
    this.conPass = ''
    f.resetForm();
  }


  submitForm(f: any): any {
    this.waiting.save = true;
    if (this.dataForm.status === 'INVALID') {
      this.alert.error('Fill all data');
      this.waiting.save = false;
      return;
    }

    let params: any = {
      id: this.user.id,
      phone: this.g['phone'].value,
      stateId: this.g['stateId'].value,
      firstName: this.g['firstName'].value,
      lastName: this.g['lastName'].value,
      zip: this.g['zip'].value,
      city: this.g['city'].value,
      referralRate: this.g['referralRate'].value,
      email: this.g['email'].value
    };

    let saveUpdate: any;
    saveUpdate = this.ds.update(params);

    saveUpdate.subscribe((resp: any) => {
      this.waiting.save = false;
      if (resp.success === true) {
        this.alert.success('Profile Updated');
        this.isSaved = true;
        let user: any = localStorage.getItem('user')
        let data = JSON.parse(user)
        data = resp.data
        localStorage.removeItem('user')
        localStorage.setItem('user', JSON.stringify(data))
      } else {
        this.alert.error(resp.errors.general as string);
        this.waiting.save = false;
        return;
      }
    });
  }
  openModal(template: TemplateRef<any>,) {
    this.modalRef = this.ms.show(template, {
      class: 'modal-md modal-dialog-centered back-office-panel',
      backdrop: 'static',
      ignoreBackdropClick: true,
      keyboard: false,
    });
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

    this.ds.changePassword(data.value).subscribe((resp: Resp) => {
      this.inprogress = false;
      if (resp.success == false) {
        this.registrationError = resp.errors.general;
        if (resp.errors.general === 'Old password did no match') {
          this.alert.error('Incorrect Old Password');
        }
        return;
      }
      this.alert.success('Password Changed Successfully');
      this.modalRef.hide()
      this.oldPass = ''
      this.newPass = ''
      this.conPass = ''
      this.changePasswordForm.reset()

    });
  }

}

