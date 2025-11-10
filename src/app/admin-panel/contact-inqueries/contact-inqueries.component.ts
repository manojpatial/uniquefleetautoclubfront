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
  selector: 'app-contact-inqueries',
  templateUrl: './contact-inqueries.component.html',
  styleUrls: ['./contact-inqueries.component.scss'],
})
export class ContactInQueriesComponent implements OnInit {
  queriesList: Array<any> = [];
  subscriptions: any = {};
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
      link: '/admin/contact-us-inquiries',
      value: 'Random Users Inquiries',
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
  setPagination(page: number) {
    this.filters.page = page;
    this.router.navigate(['/admin/contact-us-inquiries'], {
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
        this.queriesList = (resp.data.data as Array<any>) || [];
        this.pagination = resp.data as Pagination<any>;
        this.dataStatus = 'done';
      } else {
        this.alert.error(resp.errors.general);
      }
    });
  }

  subscriptionModal(template: TemplateRef<any>, i: number) {
    this.selectedIndex = i;
    this.subscriptions = this.queriesList[i].subscription
      ? this.queriesList[i].subscription
      : null;
    this.modalRef = this.ms.show(template, {
      class: 'modal-md modal-dialog-centered back-office-panel',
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
      .delete({ id: this.queriesList[this.selectedIndex].id })
      .subscribe((resp: Resp) => {
        this.waiting.save = false;
        if (resp.success) {
          this.queriesList.splice(this.selectedIndex, 1);
          this.modalRef.hide();
          this.alert.success('Deleted Successfully');
        } else {
          this.alert.error(resp.errors.general);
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
    index: number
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
    this.ds.changeStatusToActive(params).subscribe((resp: any) => {
      this.waiting.userStatus[this.selectedIndex] = false;
      if (resp.success === true) {
        this.alert.success('User Activate Successfully');
        this.queriesList[this.selectedIndex].status = 'Active';
        this.modalRef.hide();
      } else {
        this.alert.error(resp.errors);
      }
    });
  }
  changeStatusToInactive() {
    this.waiting.userStatus[this.selectedIndex] = true;
    const params = {
      id: this.selectedId,
    };
    this.ds.changeStatusToInactive(params).subscribe((resp: any) => {
      this.waiting.userStatus[this.selectedIndex] = false;
      if (resp.success === true) {
        this.alert.success('User Deactivate Successfully');
        this.queriesList[this.selectedIndex].status = 'Inactive';
        this.modalRef.hide();
      } else {
        this.alert.error(resp.errors.general || '');
      }
    });
  }
}
