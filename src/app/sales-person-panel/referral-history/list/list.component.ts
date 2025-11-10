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

@Component({
  selector: 'app-sales-person-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css'],
})
export class ListComponent implements OnInit, OnDestroy {
  referralList: Array<any> = [];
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
  breadCrum = [
    {
      link: '/sales-person/referral-history/list',
      value: 'Referral History',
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
    });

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
    this.router.navigate(['/sales-person/referral-history/list'], {
      queryParams: this.filters,
      replaceUrl: true,
    });
  }
  search(): void {
    this.ds
      .getReferralList(this.filters)
      .subscribe((resp: Resp<Pagination>) => {
        this.waiting.search = false;
        if (resp.success === true) {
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

  calculateSumUpToIndex(index: number): number {
    let sum = 0;
    for (let i = 0; i <= index; i++) {
      sum += Number(this.referralList[i].amount);
    }
    return sum;
  }

  formatDate(date: any) {
    return moment(date).format(this.cs.DATE_TIME_FORMAT.SHORT_DATE_INPUT);
  }
}
