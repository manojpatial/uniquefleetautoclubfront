import { ApiService } from 'src/app/services/api.service';
  import { Router, ActivatedRoute } from '@angular/router';
  import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
  import { UIHelpers } from 'src/app/helpers/ui-helpers';
  import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
  import {
    FormGroup,
    FormBuilder,
    FormControl,
    Validators,
  } from '@angular/forms';
  import {
    Component,
    TemplateRef,
    OnDestroy,
    OnInit,
    AfterViewInit,
  } from '@angular/core';
  import { Subject } from 'rxjs';
  import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
  import { ConstantsService } from 'src/app/services/constants.service';
  import { Pagination } from 'src/app/interfaces/response';
  import { Resp } from 'src/app/interfaces/response';
  import { DataService } from './data.service';
  import { BreadCrum } from 'src/app/interfaces/breadCrum';

  @Component({
    selector: 'app-state',
    templateUrl: './state.component.html',
    styleUrls: ['./state.component.scss']
  })
  export class StateComponent implements OnInit {
    stateList: Array<any> = [];
    serviceStations: Array<any> = [];
    dataForm: FormGroup;
    modalTitle: string;
    modalRef: BsModalRef;
    selectedIndex: number;
    selectedId: any;
    dataStatus = 'fetching';
    pagination: Pagination<any>;
    filters = {
      keyword: '',
      page: 1,
      perPage: 10,
    };
    loaderOptions = {
      rows: 5,
      cols: 3,
      colSpans: {
        0: 1,
      },
    };
    waiting: {
      search: boolean;
      save: boolean;
      userStatus: Array<any>;
    };
    breadCrum: Array<BreadCrum> = [
      {
        link: '/admin/state',
        value: 'State',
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
      private modalService: BsModalService,
      public cs: ConstantsService
    ) {
      this.waiting = {
        search: false,
        save: false,
        userStatus: [],
      };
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
  
      this.dataForm = this.fb.group({
        id: new FormControl(null),
        name: new FormControl(null, [Validators.required]),
        status: new FormControl('Active'),
      });
    }
    ngAfterViewInit(): void { }
    ngOnInit(): void {
      this.searchKeywordSub = this.searchKeyword$
        .pipe(debounceTime(1000), distinctUntilChanged())
        .subscribe((searchKeyword) => {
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
      this.router.navigate(['/admin/state'], {
        queryParams: this.filters,
        replaceUrl: true,
      });
    }
    search(): void {
      this.waiting.userStatus = [];
      this.waiting.search = true;
      this.filters.keyword = this.searchKeyword;
      this.ds.getstateList(this.filters).subscribe((resp: Resp<Pagination>) => {
        this.waiting.search = false;
        if (resp.success) {
          this.stateList = (resp.data.data as Array<any>) || [];
          this.pagination = resp.data
          this.dataStatus = 'done';
        } else {
          this.alert.error(resp.errors.general);
        }
      });
    }
  
    get g() {
      return this.dataForm.controls;
    }
  
    openModal(formModal: any, id: number, index: number) {
      this.modalTitle = 'Add New State';
      this.selectedIndex = index;
      if (index != -1) {
        this.selectedId = id;
        this.selectedIndex = index;
        this.modalTitle = 'Edit State';
        let currentState = this.stateList[index];
        this.dataForm.patchValue(currentState);
      }
  
      this.modalRef = this.ms.show(formModal, {
        class: 'modal-sm modal-dialog-centered back-office-panel',
        backdrop: 'static',
        ignoreBackdropClick: true,
        keyboard: false,
      });
    }
  
    save(f: any) {
      this.waiting.save = true;
      if (this.dataForm.invalid) {
        this.waiting.save = false;
        this.alert.error('Please fill-in valid data in all fields & try again.');
        return;
      }
      const formDataValues = this.dataForm.value;
      if (!formDataValues.status) {
          formDataValues.status = 'Active';
      }
      const formData = this.api.jsonToFormData(this.dataForm.value);
  
      let saveUpdate = this.ds.add(formData);
      if (this.g.id.value != null) {
        saveUpdate = this.ds.update(formData);
      }
  
      saveUpdate.subscribe((resp: Resp) => {
        this.waiting.save = false;
        if (resp.success) {
          if (this.g['id'].value !== null) {
            this.stateList[this.selectedIndex] = resp.data;
            this.alert.success('Changes done successfully!!');
          } else {
            let data: any = resp.data;
            this.stateList.push(resp.data);
            this.alert.success('State added successfully!!');
          }
          this.g.status.setValue('active')
          this.modalRef.hide();
          this.dataForm.reset();
        } else {
          this.alert.error(resp.errors?.general);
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
  
      this.ds
        .delete({ id: this.stateList[this.selectedIndex].id })
        .subscribe((resp: Resp) => {
          this.waiting.save = false;
          if (resp.success) {
            this.stateList.splice(this.selectedIndex, 1);
            this.modalRef.hide();
            this.alert.success('Deleted Successfully');
          } else {
            this.alert.error(resp.errors.general);
          }
        });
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
          this.alert.success('State Activate Successfully');
          this.stateList[this.selectedIndex].status = 'Active';
          this.modalRef.hide();
        } else {
          this.alert.error(resp.errors.general || '');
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
        if (resp.success) {
          this.alert.success('State Deactivate Successfully');
          this.stateList[this.selectedIndex].status = 'Inactive';
          this.modalRef.hide();
        } else {
          this.alert.error(resp.errors.general || '');
        }
      });
    }
  
    cancelButton(f: any) {
      this.dataForm.reset();
      this.modalRef.hide();
    }
  }
  
