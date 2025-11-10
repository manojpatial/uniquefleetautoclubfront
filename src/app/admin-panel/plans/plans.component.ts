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
  selector: 'app-plans',
  templateUrl: './plans.component.html',
  styleUrls: ['./plans.component.scss'],
})
export class PlansComponent implements OnInit {
  plansList: Array<any> = [];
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
      link: '/admin/plans',
      value: 'Plans',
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
      title: new FormControl('', [
        Validators.required,
        Validators.maxLength(50),
      ]),
      price: new FormControl(null, [Validators.required, Validators.min(1), Validators.max(999999.99)]),
      serviceStationIds: new FormControl(null, [Validators.required]),
      description: new FormControl('', [Validators.required]),
      status: new FormControl('Active'),
    });

    this.ds.getServiceStations().subscribe((resp: Resp<Array<Object>>) => {
      this.serviceStations = resp.data;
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
    this.router.navigate(['/admin/plans'], {
      queryParams: this.filters,
      replaceUrl: true,
    });
  }
  search(): void {
    this.waiting.userStatus = [];
    this.waiting.search = true;
    this.filters.keyword = this.searchKeyword;
    this.ds.getPlansList(this.filters).subscribe((resp: Resp<Pagination>) => {
      this.waiting.search = false;
      if (resp.success) {
        this.plansList = (resp.data.data as Array<any>) || [];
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
    this.modalTitle = 'Add New Plan';
    this.selectedIndex = index;
    if (index != -1) {
      this.selectedId = id;
      this.selectedIndex = index;
      this.modalTitle = 'Edit PLan';
      let currentPlan = this.plansList[index];
      this.dataForm.patchValue(currentPlan);
      if (currentPlan.service_stations) {
        let selectedServices = currentPlan.service_stations.map(
          (service) => service.id
        );
        this.g.serviceStationIds.setValue(selectedServices);
      }
    }

    this.modalRef = this.ms.show(formModal, {
      class: 'modal-md modal-dialog-centered back-office-panel',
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
    const formData = this.api.jsonToFormData(this.dataForm.value);

    let saveUpdate = this.ds.add(formData);
    if (this.g.id.value != null) {
      saveUpdate = this.ds.update(formData);
    }

    saveUpdate.subscribe((resp: Resp) => {
      this.waiting.save = false;
      if (resp.success) {
        if (this.g['id'].value !== null) {
          this.plansList[this.selectedIndex] = resp.data;
          this.alert.success('Changes done successfully!!');
        } else {
          let data: any = resp.data;
          this.plansList.push(resp.data);
          this.alert.success('Plan added successfully!!');
        }
        this.dataForm.reset();
        this.g.status.setValue('active')
        this.modalRef.hide();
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
      .delete({ id: this.plansList[this.selectedIndex].id })
      .subscribe((resp: Resp) => {
        this.waiting.save = false;
        if (resp.success) {
          this.plansList.splice(this.selectedIndex, 1);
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
        this.alert.success('Plan Activate Successfully');
        this.plansList[this.selectedIndex].status = 'Active';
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
        this.alert.success('Plan Deactivate Successfully');
        this.plansList[this.selectedIndex].status = 'Inactive';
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
