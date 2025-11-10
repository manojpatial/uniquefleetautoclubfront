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
import * as moment from 'moment';
import { BreadCrum } from 'src/app/interfaces/breadCrum';

@Component({
  selector: 'app-referral-history',
  templateUrl: './referral-history.component.html',
  styleUrls: ['./referral-history.component.css'],
})
export class ReferralHistoryComponent implements OnInit, OnDestroy {
  referralList: Array<any> = [];
  name: string
  sellerDetail:any=[]
  detail: Array<any> = [];
  newUserForm: FormGroup;
  modalRef: BsModalRef;
  selectedIndex: number;
  saveLoading: boolean = false;
  selectedId: any;
  dataStatus = 'fetching';
  pagination: Pagination<any>;
  gender = 'Male';
  branchList: any = [];
  lang: any;
  filters = {
    id: '',
    keyword: '',
    page: 1,
    perPage: 15,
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
    public cs: ConstantsService
  ) {
    this.waiting = {
      search: false,
      save: false,
      userStatus: [],
    };

    this.route.queryParams.subscribe((params) => {
      if (params?.['id']) {
        this.filters.id = params?.['id'];
      }
      if (params?.['name']) {
        this.name = params?.['name'];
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
        link: '/admin/sale-persons/referral-history',
        value: 'Referral History',
        params: { id: this.filters.id, name: this.name }
      }
    )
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
  getDetail(){
    this.ds.getUserDetail({ id: this.filters.id }).subscribe((resp: any) => {
      this.dataStatus = 'done';
      if (resp.success) {
        if (resp.data != null) {
          this.sellerDetail = resp.data;
          console.log(this.detail)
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
  setPagination(page: number) {
    this.filters.page = page;
    this.router.navigate(['/admin/sale-persons/referral-history'], {
      queryParams: this.filters,
      replaceUrl: true,
    });
  }
  search(): void {
    this.ds
      .getReferralHistory(this.filters)
      .subscribe((resp: Resp<Pagination>) => {
        this.waiting.search = false;
        if (resp.success) {
          this.referralList = resp.data.data;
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

  get g() {
    return this.newUserForm.controls;
  }
}
