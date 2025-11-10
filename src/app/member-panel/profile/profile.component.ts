
  
    import {
      Component,
      ElementRef,
      OnInit,
      TemplateRef,
      ViewChild,
    } from '@angular/core';
    import { ActivatedRoute, Router } from '@angular/router';
    import {
      FormGroup,
      FormBuilder,
      FormControl,
      Validators,
    } from '@angular/forms';
    import { ConstantsService } from 'src/app/services/constants.service';
    import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
    import { UIHelpers } from 'src/app/helpers/ui-helpers';
    import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
    import { BreadCrum } from 'src/app/interfaces/breadCrum';
    import { ImageCroppedEvent } from 'ngx-image-cropper';
    import { DomSanitizer } from '@angular/platform-browser';
    import { ApiService } from 'src/app/services/api.service';
    import { Country, State, City } from 'country-state-city';
import { DataService } from './data.service';
import * as moment from 'moment';
    @Component({
      selector: 'app-profile',
      templateUrl: './profile.component.html',
      styleUrls: ['./profile.component.scss']
    })
    export class ProfileComponent implements OnInit {
      id: any = -1;
      name: string;
      dataForm: FormGroup;
      formUpdated: boolean = false;
      dataStatus = 'fetching';
      detail: any;
      currentData = new Date
      isLoading:boolean =false
      editMode: boolean = false;
      croppedThumbnail: any;
      thumbnailImage: any = '';
      thmbnailChangedEvent: any;
      selectedFile: any;
      thumbnailModalRef: BsModalRef;
      thumbnail: any = '/assets/img/no_image.png';
      spinnerSVG = '/assets/images/rolling-main.svg';
      country = Country.getCountryByCode('US');
      states = State.getStatesOfCountry(this.country.isoCode);
      cities = null;
      selectedCountry: any;
      stateList:any=[]
      selectedState: any;
      selectedCity: any;
      user: any = {};
      waiting: {
        save: boolean;
      };
      breadCrum: Array<BreadCrum> = [
        {
          link: '/admin/members',
          value: 'Members',
        },
      ];
      filters = {
        status: 'active',
      };
      saveLoading = false;
      constructor(
        public ds: DataService,
        public api: ApiService,
        private alert: IAlertService,
        private fb: FormBuilder,
        public route: ActivatedRoute,
        private router: Router,
        private ms: BsModalService,
        public ui: UIHelpers,
        private ac: ActivatedRoute,
        public cs: ConstantsService,
        private sanitizer: DomSanitizer
      ) {
        route.queryParams.subscribe((params) => {
          if (params.id) {
            this.id = params.id;
          }
          if (params.name) {
            this.name = params.name;
          }
          if (params) {
          }
        });
        this.breadCrum.push({
          link: '/admin/sellers/detail',
          value: this.name,
          params: {
            id: this.id,
            name: this.name,
          },
        });
    
        this.waiting = {
          save: false,
        };
        this.dataForm = this.fb.group({
          id: new FormControl(null),
          firstName: new FormControl('', [Validators.required]),
          lastName: new FormControl('', [Validators.required]),
          email: new FormControl('', [Validators.required]),
          phone: new FormControl(null, [Validators.required]),
          dOB: new FormControl(null, Validators.required),
          gender: new FormControl('', Validators.required),
          city: new FormControl(null, [Validators.required]),
          zip: new FormControl(null, [Validators.required]),
          stateId: new FormControl(null, [Validators.required]),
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
        this.isLoading = true
        this.ds.getDetail({ id: id }).subscribe((resp: any) => {
          if (resp.success === true) {
            this.isLoading = false;
            if (resp.data !== null) {
              this.detail = resp?.data || [];
              this.dataForm.disable();
              this.dataForm.patchValue(this.detail);
              const dOB = this.detail.dOB ? moment(this.detail.dOB).toDate() : null;
              this.dataForm.patchValue({ dOB });
            }
          }
        });
      }
      // enableForm() {
      //   this.editMode = !this.editMode;
      //   this.dataForm.enable();
      //   this.g.email.disable();
      // }
     
     
    
      // onFormChange() {
      //   this.formUpdated = true;
      // }
    
      submitForm(f: any): any {
      //   this.waiting.save = true;
      //   if (this.dataForm.status === 'INVALID') {
      //     this.alert.error('Please fill-in valid data in all fields & try again.');
      //     this.waiting.save = false;
      //     return false;
      //   }
      //   let saveUpdate;
      //   if (this.dataForm.value.id != null) {
      //     saveUpdate = this.ds.update(this.dataForm.getRawValue());
      //   }
      //   saveUpdate.subscribe((resp: any) => {
      //     this.waiting.save = false;
      //     if (resp.success === true) {
      //       if (this.dataForm.value.id != null) {
      //         this.dataForm.controls.id.setValue(null);
      //         this.alert.success('Seller Updated Successfully');
      //       } else {
      //         this.alert.success('Seller Added Successfully');
      //       }
      //     } else {
      //       this.alert.error(resp.errors.general as string);
      //       return;
      //     }
      //     this.router.navigateByUrl('/admin/sellers');
      //   });
      // }
    }
  }
  