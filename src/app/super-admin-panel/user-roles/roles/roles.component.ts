import { Component, OnDestroy, OnInit, TemplateRef } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { Subject } from 'rxjs';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { ApiService } from 'src/app/services/api.service';
import { DataService } from '../data.service';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Pagination, Resp } from 'src/app/interfaces/response';

@Component({
  selector: 'app-roles',
  templateUrl: './roles.component.html',
  styleUrls: ['./roles.component.css'],
})
export class RolesComponent implements OnInit, OnDestroy {
  waiting: {
    search: boolean;
    save: boolean;
  };
  readablePermissionsList: any = [];
  permissionsList: any = [];
  rolesList: any = [];
  dataStatus = 'fetching';
  name: '';
  dataForm: FormGroup;
  selectedIndex = -1;
  modalRef: BsModalRef;
  selectedId: any;
  searchString = '';
  selectedPermissions: any = [];
  pagination: Pagination<any>;
  loading = false;
  isChecked = false;
  searchKeyword: string = '';
  searchKeyword$: Subject<string> = new Subject<string>();
  searchKeywordSub: any;
  lang: any;
  modalTitle: any = '';
  loaderOptions = {
    rows: 5,
    cols: 2,
    colSpans: {
      0: 1,
    },
  };
  filters = {
    status: '',
    keyword: '',
    page: 1,
    per_page: 20,
  };
  breadCrum = [
    {
      link: '/superadmin/user-roles',
      value: 'User Role',
    },
  ];
  constructor(
    private ds: DataService,
    private fb: FormBuilder,
    public ui: UIHelpers,
    private alert: IAlertService,
    public ms: BsModalService,
    public api: ApiService,
    private router: Router,
    public route: ActivatedRoute
  ) {
    this.waiting = {
      search: false,
      save: false,
    };
    // this.lang = this.api.translate('User.user-roles')
    // this.lang.subscribe((d: any) => {
    //     this.lang = d
    //     this.breadCrum[0].value = this.lang.roles
    // })

    this.dataForm = this.fb.group({
      id: new FormControl(null),
      name: new FormControl('', [Validators.required]),
    });

    this.route.queryParams.subscribe((params) => {
      if (params?.['page']) {
        this.filters.page = params?.['page'];
      }
      if (params?.['per_page']) {
        this.filters.per_page = params?.['per_page'];
      }
      if (params?.['keyword']) {
        this.filters.keyword = params?.['keyword'];
      }
      if (params) {
        this.getRoleList();
      }
    });

    this.searchKeywordSub = this.searchKeyword$
      .pipe(
        debounceTime(1000), // wait 1 sec after the last event before emitting last event
        distinctUntilChanged() // only emit if value is different from previous value
      )
      .subscribe((searchKeyword) => {
        this.filters.page = 1;
        this.getRoleList();
      });
  }

  ngOnDestroy(): void {
    this.searchKeywordSub.unsubscribe();
  }
  ngOnInit(): void { }

  addRemovePermission(d: any) {
    const index = this.permissionsList.findIndex(
      (data: { id: any }) => data?.id === d.id
    );
    const indexSelectedPermissions = this.selectedPermissions.findIndex(
      (data: { id: any }) => data.id === d.id
    );
    if (index > -1) {
      this.selectedPermissions.push(this.permissionsList[index]);
      this.permissionsList.splice(index, 1);
    }
    if (indexSelectedPermissions > -1) {
      this.permissionsList.push(
        this.selectedPermissions[indexSelectedPermissions]
      );
      this.selectedPermissions.splice(indexSelectedPermissions, 1);
    }
  }

  selectAll() {
    if (this.selectedPermissions.length > 0) {
      this.selectedPermissions.forEach((element, i) => {
        this.permissionsList.push(element);
      });
      this.selectedPermissions = [];
      this.selectedPermissions = [...this.permissionsList];
      this.permissionsList = [];
    } else {
      this.selectedPermissions = [...this.permissionsList];
      this.permissionsList = [];
    }
  }
  removeAll() {
    if (this.selectedPermissions.length > 0) {
      this.selectedPermissions.forEach((element, i) => {
        this.permissionsList.push(element);
      });
      this.selectedPermissions = [];
    }
  }

  get g() {
    return this.dataForm.controls;
  }

  // search():void{
  //     this.waiting.search = true

  // }

  getRoleList() {

    this.dataStatus = 'fetching';
    this.waiting.search = true;
    this.filters.keyword = this.searchKeyword;
    const list = this.ds.getPermissionsList();
    list.subscribe((resp: Resp) => {
      this.waiting.search = false;
      if (resp.success === true) {
        this.permissionsList = resp.data;
        this.readablePermissionsList = resp.data;
      }
    });

    this.dataStatus = 'fetching';
    this.waiting.search = true;
    this.filters.keyword = this.searchKeyword;
    this.ds.rolesList(this.filters).subscribe((resp: Resp<Pagination>) => {
      if (resp.success === true) {
        this.rolesList = resp.data.data;
        this.pagination = resp.data as Pagination<any>;
      }

      this.dataStatus = 'done';
    });

  }

  setPagination(page: number) {
    this.filters.page = page;
    this.router.navigate(['/admin/user-roles'], {
      queryParams: this.filters,
    });
  }

  openModal(modal: TemplateRef<HTMLElement>, index: number) {
    this.selectedIndex = index;
    this.modalTitle = 'Add User Role';
    if (index > -1) {
      this.modalTitle = 'Edit User Role';
      this.dataForm.patchValue(this.rolesList[index]);
      //this.name = this.rolesList[index].name
      this.selectedPermissions = this.rolesList[index].permissions;
      this.selectedPermissions.forEach((d: any) => {
        const indexPermissionList = this.permissionsList.findIndex(
          (data: { id: any }) => data.id == d.id
        );
        if (index > -1) {
          this.permissionsList.splice(indexPermissionList, 1);
        }
      });
    }
    this.modalRef = this.ms.show(modal, {
      class: 'modal-xl modal-dialog-centered back-office-panel',
      backdrop: 'static',
      ignoreBackdropClick: true,
      keyboard: false,
    });
  }

  confirmDelModal(template: TemplateRef<any>, id: number) {
    this.selectedId = id;
    this.modalRef = this.ms.show(template, {
      class: 'modal-sm modal-dialog-centered back-office-panel',
    });
  }

  save(data: any, f: any): any {
    this.loading = true;
    if (data.status === 'INVALID') {
      this.alert.error('Please fill-in valid data in all fields & try again.');
      this.loading = false;
      return false;
    }
    if (this.selectedPermissions.length == 0) {
      this.alert.error('Atleat select 1 permission');
      this.loading = false;

      return false;
    }
    if (this.name === null || this.name === '') {
      this.alert.error('please enter valid name');
      this.loading = false;
      return false;
    }
    data.value.permissionIds = [];
    this.selectedPermissions.forEach((d: any) => {
      data.value.permissionIds.push(d.id);
    });
    let saveUpdate = this.ds.addRole(data.value);
    if (this.dataForm.value.id !== null) {
      saveUpdate = this.ds.updateRole(data.value);
      console.log('updated value items:', data.value);
      this.loading = true;
      this.selectedId = -1;
    }
    saveUpdate.subscribe((resp: Resp): any => {
      this.loading = false;
      if (resp.success === false) {
        this.alert.error(resp.errors.general);
        this.loading = false;
        return false;
      } else {
        if (this.selectedIndex > -1) {
          this.alert.success('Changes Done Successfully');
          this.rolesList[this.selectedIndex] = resp.data;
        } else {
          this.alert.success('New Role Added Successfully');
          this.rolesList.push(resp.data);
        }
        this.getRoleList()
      }
      this.permissionsList = [...this.readablePermissionsList];
      this.selectedPermissions = [];
      if (!this.isChecked) {
        this.modalRef.hide();
      }
      f.resetForm();
    });
  }

  delete() {
    this.loading = true;
    const params = {
      id: this.selectedId,
    };
    this.ds.deleteRole(params).subscribe((resp: Resp) => {
      this.loading = false;
      if (resp.success === false) {
        //this.alert.error(resp.errors.general)
        this.modalRef.hide();
        return false;
      } else {
        this.rolesList.splice(this.selectedIndex, 1);
        this.alert.success('Deleted Successfully');
        this.modalRef.hide();
        return true;
      }
    });
  }

  confirmingModal(template: TemplateRef<any>, id: any, i: any) {
    this.selectedId = id;
    this.selectedIndex = i;
    this.modalRef = this.ms.show(template, {
      class: 'modal-sm back-office-panel',
    });
  }

  cancelButton(f: any) {
    f.resetForm();
    this.modalRef.hide();
    this.permissionsList = [...this.readablePermissionsList];
    this.selectedPermissions = [];
    this.searchString = '';
    this.getRoleList()
  }

  searchKeywordChange(value: string) {
    this.searchKeyword$.next(value);
  }
}
