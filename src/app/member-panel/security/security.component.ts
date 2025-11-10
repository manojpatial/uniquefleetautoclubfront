 import { Component, OnInit } from '@angular/core';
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
    dataStatus = 'fetching';
    user: any = {};
    stateList:any=[]
    detail: any = [];
    waiting: {
      save: boolean;
    };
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
      private modal: BsModalService,
      private api: ApiService
    ) {
      this.waiting = {
        save: false,
      };
  
      this.dataForm = this.fb.group({
        firstName: new FormControl(  null, [Validators.required]),
        lastName: new FormControl(null, [Validators.required]),
        email: new FormControl({ value: null, disabled: true }, [Validators.required]),
        city: new FormControl(null, [Validators.required]),
        zip: new FormControl(null, [Validators.required]),
        stateId: new FormControl(null, [Validators.required]),
        phone: new FormControl(null, [Validators.required]),
      });
    }
  
    ngOnInit() {
      this.user = JSON.parse(localStorage.getItem('user') as string);
      this.getDetail(this.user.id);
      window.scrollTo({ top: 0, behavior: 'smooth' })
      this. getStateList()
    }
  
  
    get g() {
      return this.dataForm.controls;
    }
    getStateList(){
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
          }
        }
      });
    }
  
  
    cancel() {
      this.router.navigate(['/dashboard']);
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
        firstName: this.g['firstName'].value,
        lastName: this.g['lastName'].value,
        city: this.g['city'].value,
        zip: this.g['zip'].value,
        phone: this.g['phone'].value,
        stateId: this.g['stateId'].value,
      };
  
    
  
      let saveUpdate: any;
      saveUpdate = this.ds.update(params);
  
      saveUpdate.subscribe((resp: any) => {
        this.waiting.save = false;
        if (resp.success === true) {
          this.alert.success('Profile Updated');
  
          // let user: any = localStorage.getItem('user')
          // let data = JSON.parse(user)
          // data = resp.data
          // localStorage.removeItem('user')
          // localStorage.setItem('user', JSON.stringify(data))
          // localStorage.setItem('preferredLanguage', resp.data.preferredLanguage)
          // location.reload()
        } else {
          this.alert.error(resp.errors.general as string);
          this.waiting.save = false;
          return;
        }
      });
    }
  
  
  }
  
