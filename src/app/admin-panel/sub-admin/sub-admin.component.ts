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
  import { Pagination, Resp } from 'src/app/interfaces/response';
  import { DataService } from './data.service';
  import { BreadCrum } from 'src/app/interfaces/breadCrum';
 
@Component({
  selector: 'app-sub-admin',
  templateUrl: './sub-admin.component.html',
  styleUrls: ['./sub-admin.component.scss']
})
export class SubAdminComponent implements OnInit {
    sellersList: Array<any> = [];
    modalRef: BsModalRef;
    selectedIndex: number;
    selectedId: any;
    dataForm: FormGroup;
    stateList:any=[]
    dataStatus = 'fetching';
    pagination: Pagination<any>;
    spinnerSVG = '/assets/images/rolling-main.svg';
    filters = {
      keyword: '',
      phone: '',
      stateId: '',
      country: '',
      zip: '',
      page: 1,
      perPage: 50,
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
    breadCrum: Array<BreadCrum> = [
      {
        link: '/admin/sub-admin',
        value: 'Sub Admins',
      },
    ];
    searchKeyword = '';
    searchphone = '';
    searchKeyword$: Subject<string> = new Subject<string>();
    searchphone$: Subject<string> = new Subject<string>();
    searchKeywordSub: any;
    searchphoneSub: any;
  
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
        if (params?.['phone']) {
          this.filters.phone = params?.['phone'];
        }
        if (params) {
          this.search();
        }
      });
      this.dataForm = this.fb.group({
        firstName: new FormControl(null, [Validators.required]),
        lastName: new FormControl(null, [Validators.required]),
        email: new FormControl('', [Validators.required, Validators.email]),
        phone: new FormControl(null, [Validators.required]),
      });
    }
  
    ngAfterViewInit(): void { }
    ngOnInit(): void {
      this.searchKeywordSub = this.searchKeyword$
        .pipe(debounceTime(1000), distinctUntilChanged())
        .subscribe((searchKeyword) => {
          console.log(searchKeyword);
          this.filters.page = 1;
          this.search();
        });
      this.searchphoneSub = this.searchphone$
        .pipe(debounceTime(1000), distinctUntilChanged())
        .subscribe((searchphone) => {
          console.log(searchphone);
          this.filters.page = 1;
          this.search();
        });
    }
    ngOnDestroy(): void {
      this.searchKeywordSub.unsubscribe();
      this.searchphoneSub.unsubscribe();
    }
    searchKeywordChange(value: string) {
      this.searchKeyword$.next(value);
    }
    searchphoneChange(value: string) {
      this.searchphone$.next(value);
    }
    setPagination(page: number) {
      this.filters.page = page;
      this.router.navigate(['/admin/sub-admin'], {
        queryParams: this.filters,
        replaceUrl: true,
      });
    }
 
    search(): void {
      this.waiting.userStatus = [];
      this.waiting.search = true;
      this.filters.keyword = this.searchKeyword;
      this.filters.phone = this.searchphone;
      this.ds.getList(this.filters).subscribe((resp: Resp<Pagination>) => {
        this.waiting.search = false;
        if (resp.success) {
          this.sellersList = (resp.data.data as Array<any>) || [];
          this.pagination = resp.data as Pagination<any>;
          this.dataStatus = 'done';
        } else {
          this.alert.error(resp.errors.general);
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
        .delete({ id: this.sellersList[this.selectedIndex].id })
        .subscribe((resp: Resp) => {
          this.waiting.save = false;
          if (resp.success) {
            this.sellersList.splice(this.selectedIndex, 1);
            this.modalRef.hide();
            this.alert.success('Deleted Successfully');
          } else {
            this.alert.error(resp.errors.general);
          }
        });
    }
    get g() {
      return this.dataForm.controls;
    }
    cancelButton(f: any) {
      f.resetForm();
      this.modalRef.hide();
    }
    cancelRegionButton(f: any) {
      this.modalRef.hide();
      f.resetForm();
    }
    openModal(template: TemplateRef<any>,) {
      this.modalRef = this.ms.show(template, {
        class: 'modal-md modal-dialog-centered back-office-panel',
        backdrop: 'static',
        ignoreBackdropClick: true,
        keyboard: false,
      });
    }
    statusConfirmingModal(
      changeStatus: TemplateRef<any>,
      id: number,
      index: number) {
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
          this.sellersList[this.selectedIndex].status = 'Active';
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
          this.alert.success('User Deactivate Successfully');
          this.sellersList[this.selectedIndex].status = 'Inactive';
          this.modalRef.hide();
        } else {
          this.alert.error(resp.errors.general || '');
        }
      });
    }
    submitForm(f: any): any {
      this.waiting.save = true;
      if (this.dataForm.status === 'INVALID') {
        this.alert.error('Please fill-in valid data in all fields & try again.');
        this.waiting.save = false;
        return false;
      }
  
      this.ds.add(this.dataForm.getRawValue()).subscribe((resp: Resp) => {
        this.waiting.save = false;
        if (resp.success) {
  
          this.alert.success('Sub Admin Added Successfully');
          this.sellersList.push(resp.data)
          this.modalRef.hide()
          this.dataForm.reset()
        } else {
          this.alert.error(resp.errors.general as string);
          return;
        }
     
      });
    }
  }
  
