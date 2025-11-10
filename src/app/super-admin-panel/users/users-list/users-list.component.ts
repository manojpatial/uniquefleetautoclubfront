import { ApiService } from 'src/app/services/api.service';
import { Router, ActivatedRoute } from '@angular/router';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { DataService } from '../data.service';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import {
  FormGroup,
  FormBuilder,
  FormControl,
  Validators,
} from '@angular/forms';
import { Component, TemplateRef, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { ConstantsService } from 'src/app/services/constants.service';
import { Pagination, Resp } from 'src/app/interfaces/response';

@Component({
  selector: 'app-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css'],
})
export class UsersListComponent implements OnInit, OnDestroy {
  rolesList: Array<any> = [];
  usersList: Array<any> = [];
  detail: Array<any> = [];
  newUserForm: FormGroup;
  modalRef: BsModalRef;
  selectedIndex: number;
  saveLoading: boolean = false;
  selectedId: any;
  dataStatus = 'fetching';
  pagination: Pagination<any>;
  modalTitle = 'Add New User';
  gender = 'Male';
  branchList: any = [];
  lang: any;
  filters = {
    keyword: '',
    page: 1,
    perPage: 15,
  };
  loaderOptions = {
    rows: 5,
    cols: 4,
    colSpans: {
      0: 1,
    },
  };
  waiting: {
    search: boolean;
    save: boolean;
    userStatus: Array<any>;
  };
  breadCrum = [
    {
      link: '/superadmin/users/list',
      value: 'User List',
    },
  ];
  searchKeyword = '';
  searchKeyword$: Subject<string> = new Subject<string>();
  searchKeywordSub: any;
  constructor(
    public ds: DataService,
    private alert: IAlertService,
    private fb: FormBuilder,
    public ui: UIHelpers,
    private route: ActivatedRoute,
    private router: Router,
    public api: ApiService,
    private ms: BsModalService,
    public cs: ConstantsService
  ) {
    this.lang = this.api.translate('User.users.personal-info');
    this.lang.subscribe((d: any) => {
      this.lang = d;
      this.breadCrum[0].value = 'User List';
    });

    this.newUserForm = this.fb.group({
      firstName: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required]),
      phone: new FormControl(null, [Validators.required]),
    });

    this.waiting = {
      search: false,
      save: false,
      userStatus: [],
    };

    this.roles();
    this.route.queryParams.subscribe((params) => {
      if (params?.['page']) {
        this.filters.page = params?.['page'];
      }
      if (params?.['perPage']) {
        this.filters.perPage = params?.['perPage'];
      }
      if (params?.['keyword']) {
        this.filters.keyword = params?.['keyword'];
      }
      if (params) {
        this.search();
      }
    });
  }
  roles() {
    this.ds.rolesList({}).subscribe((resp: Resp<Array<Object>>) => {
      if (resp.success === true) {
        this.rolesList = resp.data;
      }
    });
  }
  ngOnInit(): void {
    this.searchKeywordSub = this.searchKeyword$
      .pipe(debounceTime(1000), distinctUntilChanged())
      .subscribe((searchKeyword) => {
        console.log(searchKeyword);
        this.filters.page = 1;
        this.search();
      });
  }
  ngOnDestroy(): void {
    this.searchKeywordSub.unsubscribe();
  }
  searchKeywordChange(value: string) {
    this.searchKeyword$.next(value);
  }
  setPagination(page: number) {
    this.filters.page = page;
    this.router.navigate(['/superadmin/users/list'], {
      queryParams: this.filters,
      replaceUrl: true,
    });
  }
  search(): void {
    this.waiting.userStatus = [];
    this.waiting.search = true;
    this.filters.keyword = this.searchKeyword;
    this.ds.getList(this.filters).subscribe((resp: Resp<Pagination>) => {
      this.waiting.search = false;
      if (resp.success === true) {
        this.usersList = (resp.data.data as Array<any>) || [];
        this.pagination = resp.data as Pagination<any>;
        this.dataStatus = 'done';
      }
    });

  }
  confirmDelModal(template: TemplateRef<any>, i: number) {
    this.selectedIndex = i;
    this.modalRef = this.ms.show(template, {
      class: 'modal-sm modal-dialog-centered back-office-panel',
    });
  }
  delete() {
    this.waiting.save = true;
    const id = this.usersList[this.selectedIndex].id;
    this.ds.delete({ id }).subscribe((resp: Resp) => {
      if (resp.success === true) {
        this.waiting.save = false;
        this.usersList.splice(this.selectedIndex, 1);
        this.modalRef.hide();
        this.alert.success('Deleted Successfully');
      } else {
        this.alert.error(resp.message);
      }
    });
  }
  cancelButton(f: any) {
    f.resetForm();
    this.modalRef.hide();
  }
  cancelRegionButton(f: any) {
    this.modalRef.hide();
    f.resetForm();
  }
  statusConfirmingModal(
    changeStatus: TemplateRef<any>,
    id: number,
    index: number,
    status: string
  ) {
    this.selectedId = id;
    this.selectedIndex = index;
    this.modalRef = this.ms.show(changeStatus, {
      class: 'modal-md modal-dialog-centered back-office-panel',
      backdrop: 'static',
      ignoreBackdropClick: true,
      keyboard: false,
    });
  }
  changeStatusToActive() {
    this.waiting.userStatus[this.selectedIndex] = true;
    const params = {
      id: this.selectedId,
    };
    this.ds.changeStatusToActive(params).subscribe((resp: Resp) => {
      this.waiting.userStatus[this.selectedIndex] = false;
      if (resp.success === true) {
        this.alert.success('User Activate Successfully');
        this.usersList[this.selectedIndex].status = 'Active';
        this.modalRef.hide();
      } else {
        this.alert.error(resp.errors.general);
      }
    });
  }
  changeStatusToInactive() {
    this.waiting.userStatus[this.selectedIndex] = true;
    const params = {
      id: this.selectedId,
    };
    this.ds.changeStatusToInactive(params).subscribe((resp: Resp) => {
      this.waiting.userStatus[this.selectedIndex] = false;
      if (resp.success === true) {
        this.alert.success('user Deactivate Successfully');
        this.usersList[this.selectedIndex].status = 'Inactive';
        this.modalRef.hide();
      } else {
        this.alert.error(resp.message || '');
      }
    });
  }

  get g() {
    return this.newUserForm.controls;
  }

  openModal(formModal: any, id: number, index: number) {
    this.selectedIndex = index;
    if (index > -1) {
      this.modalTitle = 'Edit User';
      let currentuser = this.usersList[index];
      this.selectedId = id;
      this.g['id'].setValue(id);
      this.selectedIndex = index;
      this.newUserForm.patchValue(currentuser);
      console.log(currentuser);
    }
    // this.modalRef = this.ms.show(formModal, {
    //   class: 'modal-md modal-dialog-centered back-office-panel',
    //   backdrop: 'static',
    //   ignoreBackdropClick: true,
    //   keyboard: false,
    // });
  }

  save(f: any) {
    this.saveLoading = true;
    if (this.newUserForm.invalid) {
      this.saveLoading = false;
      this.alert.error('Please fill-in valid data in all fields & try again.');
      return;
    }
    const params = this.newUserForm.getRawValue();

    let saveUpdate = this.ds.add(params);
    if (this.selectedIndex !== -1) {
      saveUpdate = this.ds.update(params);
    }

    saveUpdate.subscribe((resp: any) => {
      this.saveLoading = false;
      if (resp.success === false) {
        this.alert.error(resp?.errors?.general);
      } else if (this.newUserForm.value.id === 1) {
        params.status = resp.data.status;
        params.id = resp.data.id;
        this.alert.success('Changes done successfully!!');
        this.usersList[this.selectedIndex] = params;
        this.newUserForm.controls['id'].setValue(null);
      } else {
        params.id = resp.data.id;
        params.status = 'Active';
        this.alert.success('User added successfully!!');
        this.usersList.push(params);
      }
      f.resetForm();
      this.modalRef.hide();
      this.selectedId = -1;
    });
  }
}
