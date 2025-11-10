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
  import { DataService } from './data.service';
  import { Resp } from 'src/app/interfaces/response';
  import { BreadCrum } from 'src/app/interfaces/breadCrum';
 
  @Component({
    selector: 'app-withdrawal-request',
    templateUrl: './withdrawal-request.component.html',
    styleUrls: ['./withdrawal-request.component.css']
  })
  export class WithdrawalRequestComponent implements OnInit {
    rejectionForm: FormGroup;
    withDrawlList: Array<any> = [];
    detail: any=[]
    modalRef: BsModalRef;
    id:''
    name: string
    selectedIndex: number;
    modalTitle: string;
    selectedId: any;
    dataForm: FormGroup;
    selectedPayment: any = {};
    dataStatus = 'fetching';
    pagination: Pagination<any>;
    filters = {
      sellerId: '',
      keyword: '',
      page: 1,
      perPage: 10,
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
        link: '/admin/sale-persons',
        value: 'Sale Persons',
      },
    ];
    searchKeyword = '';
    searchKeyword$: Subject<string> = new Subject<string>();
    searchKeywordSub: any;
  changeStatusReject: TemplateRef<any>;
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
        if (params?.['id']) {
          this.filters.sellerId = params?.['id'];
        }
        if (params?.['page']) {
          this.filters.page = params?.['page'];
        }
        if (params?.['perPage']) {
          this.filters.perPage = params?.['perPage'];
        }
        if (params) {
          this.search();
          this. getDetail()
        }
        this.breadCrum.push(
          {
            link: '/admin/withdrawal-request/list', 
            value: 'Withdrawal Requests',
            params: { id: this.id, name: this.name }
          }
        )
      });
  
      this.rejectionForm = new FormGroup({
        id: new FormControl(null),
        rejectionReason: new FormControl(null, Validators.required),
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
    }
    getDetail(){
      this.ds.getUserDetail({ id: this.filters.sellerId }).subscribe((resp: any) => {
        this.dataStatus = 'done';
        if (resp.success) {
          if (resp.data != null) {
            this.detail = resp.data;
     
          }
        }
      });
    }
    ngOnDestroy(): void {
      this.searchKeywordSub.unsubscribe();
    }
    searchKeywordChange(value: string) {
      this.searchKeyword$.next(value);
    }
    get g() {
      return this.rejectionForm.controls; 
    }
    setPagination(page: number) {
      this.filters.page = page;
      this.router.navigate(['/admin/withdrawal-request/list'], {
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
        if (resp.success) {
          this.withDrawlList = (resp.data.data as Array<any>) || [];
          this.pagination = resp.data as Pagination<any>;
          this.dataStatus = 'done';
        } else {
          this.alert.error(resp.errors.general);
        }
      });
    }
    changeStatusToPaid() {
      this.waiting.userStatus[this.selectedIndex] = true;
      const params = {
        id: this.selectedId,
      };
      this.ds.changeStatusToPaid(params).subscribe((resp: any) => {
        this.waiting.userStatus[this.selectedIndex] = false;
        if (resp.success === true) {
          this.alert.success('Approved Successfully');
          this.withDrawlList[this.selectedIndex].status = 'approved';
          this.modalRef.hide();
        } else {
          this.alert.error(resp.errors.general || '');
        }
      });
    }
    changeStatusToReject(f) {
      this.waiting.userStatus[this.selectedIndex] = true;
      const params = {
        id: this.selectedId,
        rejectionReason: this.rejectionForm.value.rejectionReason
      };
      this.ds.changeStatusToReject(params).subscribe((resp: any) => {
        this.waiting.userStatus[this.selectedIndex] = false;
        if (resp.success === true) {
          this.alert.success('Rejected Successfully');
          this.withDrawlList[this.selectedIndex].status = 'rejected';
          this.rejectionForm.reset();
          this.modalRef.hide();
        } else {
          this.alert.error(resp.errors);
        }
      });
    }
    
    statusConfirmingModal(changeStatus: TemplateRef<any>, id: number, index: number) {
      this.selectedId = id;
      this.selectedIndex = index;
      
      if (changeStatus === this.changeStatusReject) {
        this.rejectionForm.reset();
        this.rejectionForm.patchValue({ id: this.selectedId });
      }
      
      this.modalRef = this.ms.show(changeStatus, {
        class: 'modal-md modal-dialog-centered back-office-panel',
        backdrop: 'static',
        ignoreBackdropClick: true,
        keyboard: false,
      });
    }
    
    cancelButton(f: any) {
      f.resetForm();
      this.modalRef.hide();
    }
  
    cancel() {
      this.modalRef.hide();
    }
  }
  


