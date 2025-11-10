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
    selector: 'app-seller-bank-detail',
    templateUrl: './seller-bank-detail.component.html',
    styleUrls: ['./seller-bank-detail.component.css']
  })
  export class SellerBankDetailComponent implements OnInit {
    bankDetailList: Array<any> = [];
    detail: any = {};
    sellerDetail:any =[]
    sellerId:any
    modalRef: BsModalRef;
    selectedIndex: number;
    selectedId: any;
    dataStatus = 'fetching';
    pagination: Pagination<any>;
    filters = {
      keyword: '',
     sellerId:'',
      page: 1,
      perPage: 50,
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
        link: '/admin/sale-persons',
        value: 'Sale Persons',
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
          if (params.id) {
            this.sellerId = params.id;
            this.filters.sellerId = this.sellerId;
          }
          if (params?.['sellerId']) {
            this.filters.keyword = params?.['sellerId'];
          }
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
          this.getDetail()
        }
      });
      this.breadCrum.push(
        {
          link: '/admin/sale-persons/bank-details',
          value: 'Bank Details',
        }
      )
    }
    ngAfterViewInit(): void {}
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
      this.router.navigate(['/admin/sale-persons/bank-details'], {
        queryParams: this.filters,
        replaceUrl: true,
      });
    }
    getDetail(){
      this.ds.getUserDetail({ id: this.filters.sellerId }).subscribe((resp: any) => {
        this.dataStatus = 'done';
        if (resp.success) {
          if (resp.data != null) {
            this.sellerDetail = resp.data;
     
          }
        }
      });
    }
    search(): void {
      this.waiting.userStatus = [];
      this.waiting.search = true;
      this.filters.keyword = this.searchKeyword;
      this.ds.getList(this.filters).subscribe((resp: Resp<Pagination>) => {
        this.waiting.search = false;
        if (resp.success) {
          this.bankDetailList = (resp.data.data as Array<any>) || [];
          this.pagination = resp.data as Pagination<any>;
          this.dataStatus = 'done';
        } else {
          this.alert.error(resp.errors.general);
        }
      });
    }
  
    detailModal(template: TemplateRef<any>, i: number) {
      this.selectedIndex = i;
      this.detail = this.bankDetailList[i]
      console.log(this.detail, 'subs');
      this.modalRef = this.ms.show(template, {
        class: 'modal-md modal-dialog-centered back-office-panel',
      });
    }
    cancelButton(f: any) {
      f.resetForm();
      this.modalRef.hide();
    }
  }
  
