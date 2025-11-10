 import { Component, OnInit } from '@angular/core';
    import {
      FormGroup,
      FormBuilder,
      FormControl,
      Validators,
    } from '@angular/forms';
    import { ActivatedRoute, Router } from '@angular/router';
    import { UIHelpers } from 'src/app/helpers/ui-helpers';
    import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
    import { ConstantsService } from 'src/app/services/constants.service';
    import { DataService } from './data.service';
    import { ApiService } from 'src/app/services/api.service';
    @Component({
      selector: 'app-settings',
      templateUrl: './settings.component.html',
      styleUrls: ['./settings.component.css']
    })
    export class SettingsComponent implements OnInit {
      cs = ConstantsService;
      isRequired = false;
      id: any = -1;
      dataForm: FormGroup;
      dataStatus = 'fetching';
      detail: any = [];
      waiting: {
        save: boolean;
      };
      breadCrum = [
        {
          link: '/admin/settings/detail',
          value: 'Settings',
        },
      ];
      filters = {
        status: 'Active',
        orderBy: 'name',
        order: 'ASC',
      };
      saveLoading = false;
      constructor(
        public ds: DataService,
        private alert: IAlertService,
        private fb: FormBuilder,
        public route: ActivatedRoute,
        private router: Router,
        public ui: UIHelpers,
        public api: ApiService
      ) {
        this.waiting = {
          save: false,
        };
    
        this.dataForm = this.fb.group({
          minWithdrawalLimit: new FormControl(null, [Validators.required]),
          totalCarDiscountPercentage: new FormControl(null, [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]),
          totalCarDiscountAge: new FormControl(null, [Validators.required, Validators.min(1), Validators.max(12)])
        });
      }
    
      ngOnInit() {
        this.getDetail();
      }
    
      get g() {
        return this.dataForm.controls;
      }
    
      getDetail() {
          this.ds.getDetail().subscribe((resp: any) => {
            if (resp.success === true) {
              if (resp.data !== null) {
                this.detail = resp?.data || [];
                this.dataForm.patchValue(this.detail);
                this.id = resp.data.id;
              }
            }
            this.dataStatus = 'done'
          });
        }    
      cancel() {
        this.router.navigate(['admin/dashboard']);
      }
    
      save(f: any): any {
        this.waiting.save = true;
        if (this.dataForm.status === 'INVALID') {
          this.alert.error('Please fill-in valid data in all fields & try again.');
          this.waiting.save = false;
          return;
        }
    
        let params: any = {
          minWithdrawalLimit: this.g['minWithdrawalLimit'].value,
          totalCarDiscountPercentage: this.g['totalCarDiscountPercentage'].value,
          totalCarDiscountAge: this.g['totalCarDiscountAge'].value
        };
        
        let updateParams: any = {
          id: this.id,
          minWithdrawalLimit: this.g['minWithdrawalLimit'].value,
          totalCarDiscountPercentage: this.g['totalCarDiscountPercentage'].value,
          totalCarDiscountAge: this.g['totalCarDiscountAge'].value
        };
        
        let saveUpdate: any;
        if (this.id == -1) {
          saveUpdate = this.ds.add(params);
        }
    
        if (this.id > -1) {
          saveUpdate = this.ds.update(updateParams);
        }
    
        saveUpdate.subscribe((resp: any) => {
          this.waiting.save = false;
          if (resp.success === true) {
            if (this.id == -1) {
              this.alert.success('Settings saved successfully!');
            }
            if (this.id > -1) {
              this.alert.success('Settings updated successfully!');
            }
          } else {
            this.alert.error(resp.errors.general as string);
            this.waiting.save = false;
            return;
          }
        });
      }
    }
    