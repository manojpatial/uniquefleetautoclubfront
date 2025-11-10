import { ApiService } from 'src/app/services/api.service';
import { Router, ActivatedRoute } from '@angular/router';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { DatePipe, formatDate } from '@angular/common';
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
import { BreadCrum } from 'src/app/interfaces/breadCrum';
import { DataService } from '../data.service';
import * as moment from 'moment';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {
  dataForm: FormGroup;
  subscriptionList: Array<any> = [];
  memberDetail:any=[]
  subscriptions: any = {};
  modalRef: BsModalRef;
  selectedIndex: number;
  selectedId: any;
  dataStatus = 'fetching';
  memberId: any
  modalTitle: string;
  pagination: Pagination<any>;
  filters = {
    keyword: '',
    page: 1,
    perPage: 50,
    memberId: ''
  };
  loaderOptions = {
    rows: 5,
    cols: 6,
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
      link: '/admin/members',
      value: 'Members',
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
    route.queryParams.subscribe((params) => {
      if (params.id) {
        this.memberId = params.id;
        console.log(this.memberId)
      }

    })
    this.breadCrum.push({
      link: '/admin/members/subscription/list',
      value: 'Member Subscriptions',
      params: { id: this.memberId }
    },)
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
      if (this.memberId) {
        this.filters.memberId = this.memberId;
      }
      if (params) {
        this.search();
        this.getDetail()
      }
    });
    this.dataForm = this.fb.group({
      id: new FormControl(null),
      endDate: new FormControl(null, [Validators.required]),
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
    this.router.navigate(['/admin/members/subscription/list'], {
      queryParams: this.filters,
      replaceUrl: true,
    });
  }
  getDetail(){
    this.ds.getUserDetail({ id: this.filters.memberId }).subscribe((resp: any) => {
      this.dataStatus = 'done';
      if (resp.success) {
        if (resp.data != null) {
          this.memberDetail = resp.data;
        }
      }
    });
  }
  search(): void {
    this.waiting.userStatus = [];
    this.waiting.search = true;
    this.ds.getList(this.filters).subscribe((resp: Resp<Pagination>) => {
      this.waiting.search = false;
      if (resp.success) {
        this.subscriptionList = (resp.data.data as Array<any>) || [];
        this.pagination = resp.data as Pagination<any>;
        this.dataStatus = 'done';
      } else {
        this.alert.error(resp.errors.general);
      }
    });
  }

  openModal(formModal: any, id: number, index: number) {
    if (index != -1) {
      this.selectedId = id;
      this.selectedIndex = index;
      this.modalTitle = 'Edit Subscription';
      const endDate = moment(this.subscriptionList[index].endDate).toDate()
      this.dataForm.patchValue({ endDate });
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
    const formattedEndDate = moment(this.g['endDate'].value).format('YYYY-MM-DD');
    const params: any =
    {
      id: this.selectedId,
      endDate: this.g['endDate'].value,
    }
    let saveUpdate = this.ds.update(params);
    saveUpdate.subscribe((resp: any) => {
      this.waiting.save = false;
      if (resp.success) {
        this.subscriptionList[this.selectedIndex].endDate = resp.data.endDate;
        this.alert.success('Changes done successfully!!');
        this.dataForm.reset();
        this.modalRef.hide();
      }
      else {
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

  cancelButton(f: any) {
    f.resetForm();
    this.modalRef.hide();
  }
  get g() {
    return this.dataForm.controls;
  }
}
