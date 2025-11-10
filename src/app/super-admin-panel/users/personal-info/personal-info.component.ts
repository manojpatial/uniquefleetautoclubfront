import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { DataService } from './../data.service';
import { ApiService } from 'src/app/services/api.service';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ConstantsService } from 'src/app/services/constants.service';
import { Pagination, Resp } from 'src/app/interfaces/response';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-personal-info',
  templateUrl: './personal-info.component.html',
  styleUrls: ['./personal-info.component.css'],
})
export class PersonalInfoComponent implements OnInit {
  rolesList: Array<any> = [];
  usersList: Array<any> = [];
  userId: any = -1;
  adminForm: FormGroup;
  data: Array<any> = [];
  detail: Array<any> = [];
  userForm: FormGroup;
  selectedIndex: number;
  selectedStatus: any;
  selectedId: any;
  dataStatus: boolean = false;
  modalTitle = '';
  gender = 'Male';
  disableEmail: boolean = false;
  branchList: any = [];
  lang: any;
  waiting: {
    search: boolean;
    save: boolean;
    userStatus: Array<any>;
  };
  filters = {
    keyword: '',
    status: '',
    page: 1,
    perPage: 20,
  };
  saveLoading: any;
  constructor(
    public ds: DataService,
    private alert: IAlertService,
    private fb: FormBuilder,
    public ui: UIHelpers,
    private route: ActivatedRoute,
    private router: Router,
    public api: ApiService,

    public cs: ConstantsService
  ) {
    this.ds.step = 'personal-info';

    this.lang = this.api.translate('User.users.personal-info');
    this.lang.subscribe((d: any) => {
      this.lang = d;
    });

    this.userForm = this.fb.group({
      firstName: new FormControl('', [Validators.required]),
      email: new FormControl(null, [
        Validators.required,
        Validators.maxLength(100),
        Validators.email,
      ]),
      phone: new FormControl('', [Validators.required]),
    });

    ds.getList(this.filters).subscribe((resp: Resp<Pagination>) => {
      this.usersList = resp.data.data;
    });

    this.route.queryParams.subscribe((params) => {
      if (params?.['id']) {
        this.userId = params?.['id'];

        if (this.userId != -1) {
          this.ds.getUser({ id: this.userId }).subscribe((resp: any) => {
            if (resp.success === true) {
              this.data = resp.data;
              this.userForm.patchValue(resp.data);
              this.userForm.patchValue(resp.data.user);
              this.userForm.controls['email'].disable();
              this.dataStatus = true;
            }
          });
        } else {
          this.dataStatus = true;
        }
      }
    });

    this.waiting = {
      search: false,
      save: false,
      userStatus: [],
    };
  }
  ngOnInit(): void {}
  cancelButton(f: any) {
    f.resetForm();
  }

  get g() {
    return this.userForm.controls;
  }

  save(f: any) {
    this.waiting.save = true;
    if (this.userForm.status === 'INVALID') {
      this.alert.error('Invalid Data');
      this.waiting.save = false;
      return;
    }

    const param: any = {
      firstName: this.userForm.controls?.['firstName'].value,
      email: this.userForm.controls?.['email'].value,
      phone: this.userForm.controls?.['phone'].value,
    };

    let saveUpdate: Observable<any>;

    if (this.userId == -1) {
      saveUpdate = this.ds.add(param);
    } else if (this.userId != -1) {
      param.id = this.userId;
      saveUpdate = this.ds.update(param);
    }

    if (saveUpdate) {
      saveUpdate.subscribe((resp: any) => {
        this.waiting.save = false;
        if (resp.success == true) {
          if (this.userId == -1) {
            this.userId = resp.data.id;
            this.alert.success(
              'Added Successfully! Please Assign Roles and Permissions'
            );
            f.resetForm();
          } else {
            this.alert.success('Updated Successfully');
          }

          this.router.navigate(['/superadmin/users/roles'], {
            queryParams: { id: this.userId },
            replaceUrl: true,
          });
        }
      });
    } else {
      this.waiting.save = false;
      this.alert.error('No action performed');
    }
  }
}
