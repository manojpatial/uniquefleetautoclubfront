  import {    Component,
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
import { DataService } from '../data.service';
  
@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent implements OnInit {
    id: any = -1;
    name: string;
    dataForm: FormGroup;
    formUpdated: boolean = false;
    dataStatus = 'fetching';
    detail: any;
    editMode: boolean = false;
    selectedFile: any;
    thumbnail: any = '/assets/img/no_image.png';
    spinnerSVG = '/assets/images/rolling-main.svg';
    country = Country.getCountryByCode('US');
    states = State.getStatesOfCountry(this.country.isoCode);
    cities = null;
    selectedCountry: any;
    selectedState: any;
    selectedCity: any;
  
    waiting: {
      save: boolean;
    };
    breadCrum: Array<BreadCrum> = [
      {
        link: '/superadmin/sub-admin',
        value: 'Sub Admins',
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
          this.getDetail();
        }
      });
      this.breadCrum.push({
        link: '/superadmin/sub-admin/detail',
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
        lastName: new FormControl(null, [Validators.required]),
        email: new FormControl('', [Validators.required]),
        phone: new FormControl(null, [Validators.required]),
      });
    }
    ngOnInit() {
     }
    get g() {
      return this.dataForm.controls;
    }
    getDetail() {
      this.ds.getUserDetail({ id: this.id }).subscribe((resp: any) => {
        this.dataStatus = 'done';
        if (resp.success) {
          if (resp.data != null) {
            this.detail = resp.data;
            this.dataForm.disable();
            this.dataForm.patchValue(this.detail);
          }
        }
      });
    }
  
    enableForm() {
      this.editMode = !this.editMode;
      this.dataForm.enable();
      this.g.email.disable();
    }
  
  
  
    onFormChange() {
      this.formUpdated = true;
    }
  
    submitForm(f: any): any {
      this.waiting.save = true;
      if (this.dataForm.status === 'INVALID') {
        this.alert.error('Please fill-in valid data in all fields & try again.');
        this.waiting.save = false;
        return false;
      }
      let saveUpdate;
      if (this.dataForm.value.id != null) {
        saveUpdate = this.ds.update(this.dataForm.getRawValue());
      } else {
        saveUpdate = this.ds.add(this.dataForm.getRawValue());
      }
      saveUpdate.subscribe((resp: any) => {
        this.waiting.save = false;
        if (resp.success === true) {
          if (this.dataForm.value.id != null) {
            this.dataForm.controls.id.setValue(null);
            this.alert.success('Sub-Admin Updated Successfully');
          } else {
            this.alert.success('Sub-Admin Added Successfully');
          }
        } else {
          this.alert.error(resp.errors.general as string);
          return;
        }
        this.router.navigateByUrl('/superadmin/sub-admin');
      });
    }
  }
  
