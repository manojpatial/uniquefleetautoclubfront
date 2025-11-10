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
  selector: 'app-payment-history',
  templateUrl: './payment-history.component.html',
  styleUrls: ['./payment-history.component.css'],
})
export class PaymentHistoryComponent implements OnInit, OnDestroy {
  paymentList: Array<any> = [];
  name: string
  id:''
  sellerDetail:any =[]
  detail: Array<any> = [];
  requestForm: FormGroup;
  modalRef: BsModalRef;
  selectedIndex: number;
  saveLoading: boolean = false;
  withDrawStatus: any;
  totalBalance: number;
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
    cols: 5,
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

    this.requestForm = new FormGroup({
      id: new FormControl(null),
      amount: new FormControl(null),
    });

    this.route.queryParams.subscribe((params) => {
      if (params?.['id']) {
        this.filters.id = params?.['id'];
        this.g.id.setValue(this.filters.id)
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
        this.getBalance()
        this. getDetail()
      }
    });
    this.breadCrum.push(
      {
        link: '/admin/sale-persons/payment-history',
        value: 'Payment History',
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
    this.router.navigate(['/admin/sale-persons/payment-history'], {
      queryParams: this.filters,
      replaceUrl: true,
    });
  }

  get g() {
    return this.requestForm.controls;
  }

  search(): void {
    this.ds.getPaymentHistory(this.filters).subscribe((resp: Resp<Pagination>) => {
      this.waiting.search = false;
      if (resp.success) {
        this.paymentList = resp.data.data;
        this.pagination = resp.data as Pagination<any>;
        this.dataStatus = 'done';
      }
    });
  }

  getBalance() {
    this.ds.getBalance({ id: this.filters.id }).subscribe((resp: any) => {
      if (resp.success) {
        this.totalBalance = Number(resp.data.amount);
        this.g['amount'].setValidators([
          Validators.required,
          Validators.min(0),
          Validators.max(this.totalBalance as number),
        ]);
        this.g['amount'].updateValueAndValidity();
      }
    });
  }

  reqStatus() {
    this.ds.reqStaus().subscribe((resp: any) => {
      if (resp.success) {
        if (resp.data != null) {
          this.withDrawStatus = resp.data.status;
        } else {
          this.withDrawStatus = true;
        }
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

  // calculateSumUpToIndex(index: number): number {
  //   let sum = 0;
  //   for (let i = 0; i <= index; i++) {
  //     sum += Number(this.paymentList[i].amount);
  //   }
  //   return sum;
  // }

  calculateSumFromIndex(index: number): number {
    let sum = 0;
    for (let i = index; i < this.paymentList.length; i++) {
      sum += Number(this.paymentList[i].amount);
    }
    return sum;
  }


  confirmPayoutModal(template: TemplateRef<any>) {
    this.modalRef = this.ms.show(template, {
      class: 'modal-sm modal-dialog-centered back-office-panel',
    });
  }

  payout() {
    this.waiting.save = true;
    if (this.requestForm.invalid) {
      this.alert.error('Please fill-in valid data & try again.');
      this.waiting.save = false;
      return;
    }
    this.ds.payout(this.requestForm.value).subscribe((resp: Resp<any>) => {
      this.waiting.save = false;
      if (resp.success === false) {
        this.alert.error(resp?.errors.general as string);
        return;
      } else {
        if (resp.data != null) {
          this.totalBalance += Number(resp.data.amount)
          this.paymentList.unshift(resp.data)
        }
        else {
          this.totalBalance -= this.g.amount.value
        }
        this.modalRef.hide();
        this.g.amount.reset()
        this.alert.success('Payout Successfully!!');
      }
    });
  }
}
