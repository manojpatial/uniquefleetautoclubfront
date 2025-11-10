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
  withDrawlList: Array<any> = [];
  detail: any = []
  modalRef: BsModalRef;
  id: ''
  balance: number = 0;
  paymentList: any = []
  name: string
  selectedIndex: number;
  modalTitle: string;
  selectedId: any;
  dataForm: FormGroup;
  selectedPayment: any = {};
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
      link: '/sales-person/withdrawal-request/list',
      value: 'Withdrawal Requests',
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
      if (params?.['page']) {
        this.filters.page = params?.['page'];
      }
      if (params?.['perPage']) {
        this.filters.perPage = params?.['perPage'];
      }
      if (params) {
        this.search();
        this.getbalance()
      }
      this.dataForm = this.fb.group({
        id: new FormControl(null),
        amount: new FormControl(null, [
          Validators.required,
          Validators.min(1),
          Validators.max(this.balance)
        ]),
      });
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

  ngOnDestroy(): void {
    this.searchKeywordSub.unsubscribe();
  }
  searchKeywordChange(value: string) {
    this.searchKeyword$.next(value);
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
  setPagination(page: number) {
    this.filters.page = page;
    this.router.navigate(['/sales-person/withdrawal-request/list'], {
      queryParams: this.filters,
      replaceUrl: true,
    });
  }

  getbalance() {
    const params = {

    }
    this.ds.getPaymentList(params).subscribe((resp: any) => {
      if (resp.success) {
        this.paymentList = resp?.data?.data;
        if (resp?.data > 0) {
          for (let payment of this.paymentList) {
            this.balance = Number(payment.seller.wallet.amount);
          }
        }
      }
    });
  }
  openModal(formModal: any) {
    this.modalTitle = 'Withdrawal Amount';
    this.modalRef = this.ms.show(formModal, {
      class: 'modal-sm modal-dialog-centered back-office-panel',
      backdrop: 'static',
      ignoreBackdropClick: true,
      keyboard: false,
    });
  }
  get g() {
    return this.dataForm.controls;
  }
  save(f: any) {
    this.waiting.save = true;
    if (this.dataForm.invalid) {
      this.waiting.save = false;
      this.alert.error('Please fill-in valid data in all fields & try again.');
      return;
    }
    const formData = this.api.jsonToFormData(this.dataForm.value);

    let saveUpdate = this.ds.update(formData)
    saveUpdate.subscribe((resp: Resp) => {
      this.waiting.save = false;
      if (resp.success) {
        this.alert.success('Added successfully!!');
        this.modalRef.hide()
      }
      else {
        this.alert.error(resp.errors?.general);
      }
    })
  }
  cancelButton(f: any) {
    f.resetForm();
    this.modalRef.hide();
  }
}




