import {
  Component,
  ElementRef,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormGroup,
  FormBuilder,
  FormControl,
  Validators,
} from '@angular/forms';
import { ConstantsService } from 'src/app/services/constants.service';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { BreadCrum } from 'src/app/interfaces/breadCrum';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import { DomSanitizer } from '@angular/platform-browser';
import { ApiService } from 'src/app/services/api.service';
import { Country, State, City } from 'country-state-city';
import { DataService } from './data.service';
import * as moment from 'moment';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  id: any = -1;
  name: string;
  dataForm: FormGroup;
  modalTitle: string;
  modalRef: BsModalRef;
  plansList: any = []
  selectedIndex: number;
  stations: any = []
  spinnerSVG = '/assets/images/rolling-main.svg'
  selectedId: any;
  dataStatus = 'fetching';
  vehiclesStatus: string = ''
  detail: any;
  totaledCarModalRef: BsModalRef;
  selectedCarId: number;
  selectedSubscriptionId: number;
  currentData = new Date
  isLoading: boolean = true
  carList: any = []
  carId: any = -1
  gotError: boolean = false
  errorMsg: string = 'test'

  subscriptionPlanId: any = -1
  subscriptionCarId: any = -1
  user: any = {};
  code: any = []
  resposneLoaded: boolean = false
  dicoutPercentage: ''
  selectedVehicleId: any
  subscriptionsDate: any = []
  subscriptionsId: any = []
  subscriptionLoading: boolean = false
  selectedCar: any;
  currentStep: string = 'carDetails';
  carDetails = {
    make: '',
    model: '',
    year: null,
    vin: ''
  };
  subscriptions = [
    { startDate: '2023-01-01', endDate: '2023-12-31', amount: 100, planName: 'Basic' },
    { startDate: '2023-01-01', endDate: '2023-12-31', amount: 200, planName: 'Standard' },
    { startDate: '2023-01-01', endDate: '2023-12-31', amount: 300, planName: 'Premium' },
  ];
  selectedSubscription = null;
  waiting: {
    save: boolean;
  };
  filters = {
    status: 'active',
  };

  vehicles = [
    {
      name: 'City',
      status: 'active'
    }
  ]
  saveLoading = false;
  constructor(
    public ds: DataService,
    public api: ApiService,
    private alert: IAlertService,
    private fb: FormBuilder,
    public route: ActivatedRoute,
    private router: Router,
    private ms: BsModalService,
    public ui: UIHelpers,
    private ac: ActivatedRoute,
    public cs: ConstantsService,
    private sanitizer: DomSanitizer
  ) {
    route.queryParams.subscribe((params) => {
      if (params.id) {
        this.id = params.id;
      }
      if (params) {
      }
    });

    this.waiting = {
      save: false,
    };
    this.dataForm = this.fb.group({
      planId: new FormControl(''),
      make: new FormControl('', Validators.required),
      model: new FormControl('', Validators.required),
      year: new FormControl(null, Validators.required),
      vin: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{16}$')])
    });
  }
  ngOnInit() {
    this.getCarList()
    this.getSettings()
    {
      this.getPlansList()
    }
    this.user = JSON.parse(localStorage.getItem('user') as string);
    //this.getDetail(this.user.id);
  }


  setStep(step: string) {
    this.waiting.save = true;
    if (this.dataForm.status === 'INVALID') {
      this.gotError = true
      this.errorMsg = 'Please add car details first for subscribing a plan!'
      this.waiting.save = false;
      return
    } else {
      
       this.gotError = false
      this.errorMsg = ''
    }
    setTimeout(() => {  
      this.currentStep = step;
      this.waiting.save = false;
    }, 500);
  }


  selectSubscription(subscription) {
    this.selectedSubscription = subscription;
  }

  subscribePlan(id: any) {
    if (this.subscriptionCarId == -1) {
      // this.alert.error('Please add car details first for subscribing a plan!');
      this.gotError = true
      this.errorMsg = 'Please add car details first for subscribing a plan!'
      return
    }

    let params: any = {
      'carId': this.subscriptionCarId,
      'planId': id
    }

    this.ds.subscribePlan(params).subscribe((resp: any) => {
      if (resp.success) {
        this.alert.success('Plan subscribe successfully!');
        window.location.href = resp.data;
        this.gotError = false
      } else {
        this.alert.error(resp.errors.general);
      }
    });
  }

  getPlansList() {
    this.ds.getPlans().subscribe((resp: any) => {
      if (resp.success) {
        this.isLoading = false;
        this.plansList = resp.data;
        this.plansList.forEach(element => {
          let currentAmount = element.price.split('.')
          element.mainAmount = currentAmount[0]
          element.decimalAmount = currentAmount[1]
        });
      }
    });
  }
  getSettings() {
    this.ds.getSettings().subscribe((resp: any) => {
      if (resp.success) {
        this.isLoading = false;
        this.dicoutPercentage = resp.data.totalCarDiscountPercentage
      }
    });
  }


  get g() {
    return this.dataForm.controls;
  }

  onCarSelect(carId: number, vehicleStatus: any) {
    this.subscriptionLoading = true
    this.carId = carId
    this.vehiclesStatus = vehicleStatus
    const data = this.carList.find(car => car.id === carId);
    this.selectedCar = data
    console.log('car', data)
    if (data.subscriptions.length > 0) {
      if (data.subscriptions[0].plan?.service_stations) {
        this.stations = data.subscriptions[0].plan?.service_stations
      } else {
        this.stations = [];
      }
      this.subscriptionsDate = data.subscriptions[0]
      this.subscriptionsId = data.subscriptions[0].id
      this.subscriptionLoading = false

    } else {
      this.stations = [];
      this.subscriptionLoading = false
    }
  }

  openTotaledCarModal(formModal: any, carId: number, subscriptionsId: number) {
    this.modalTitle = 'Totaled Car';
    this.carId = carId
    this.selectedVehicleId = subscriptionsId;
    this.modalRef = this.ms.show(formModal, {
      class: 'modal-md modal-dialog-centered back-office-panel',
      backdrop: 'static',
      ignoreBackdropClick: true,
      keyboard: false,
    });
  }


  cancelTotaledCar() {
    this.resposneLoaded = false
    this.carId = -1
    this.modalRef.hide();
  }


  handleTotaledCar(carId: number, subscriptionId: number) {
    this.waiting.save = true;
    let params: any = {
      carId: this.carId,
      subscriptionId: this.subscriptionsId
    };
    let saveUpdate = this.ds.totaled(params);
    saveUpdate.subscribe((resp: any) => {
      this.resposneLoaded = true
      this.waiting.save = false;
      if (resp.success === true) {
        this.code = resp.data;
        console.log('code', this.code)
        this.alert.success('Car totaled Successfully');
        this.selectedCar.totaled_status = 1

        const currentCar = this.carList.findIndex(car => car.id === carId);
        this.carList[currentCar].status = 'Inactive'

      }

    })
  }

  openModal(formModal: any, id: number, index: number) {
    this.modalTitle = 'Add New Car';
    this.selectedIndex = index;
    // if (index != -1) {
    //   this.selectedId = id;
    //   this.selectedIndex = index;
    //   this.modalTitle = 'Edit Cart';
    //   let currentPlan = this.plansList[index];
    //   this.dataForm.patchValue(currentPlan);
    //   if (currentPlan.service_stations) {
    //     let selectedServices = currentPlan.service_stations.map(
    //       (service) => service.id
    //     );
    //     this.g.serviceStationIds.setValue(selectedServices);
    //   }
    // }

    this.modalRef = this.ms.show(formModal, {
      class: 'modal-xl modal-dialog-centered back-office-panel',
      backdrop: 'static',
      ignoreBackdropClick: true,
      keyboard: false,
    });
  }
  cancel() {
    this.modalRef.hide()
    this.dataForm.reset()
    this.currentStep = 'carDetails'
    this.subscriptionCarId = -1
    this.subscriptionPlanId = -1
    this.errorMsg = ''
    this.gotError = false
  }
  

  getDetail(id: number) {
    // this.isLoading = true
    this.ds.getDetail({ id: id }).subscribe((resp: any) => {
      if (resp.success === true) {
        //     this.isLoading = false;
        if (resp.data !== null) {
          this.detail = resp?.data || [];
          this.dataForm.patchValue({
            // subscriptionId: this.detail.subscription.id
          });
        }
      }
    });
  }

  getCarList() {
    this.ds.getCar(this.filters).subscribe((resp: any) => {
      if (resp.success) {
        this.isLoading = false;
        this.carList = resp.data;
      }
    })
  }

  submitForm(f: any): any {
    console.log(this.dataForm)
    this.waiting.save = true;
    if (this.dataForm.status === 'INVALID') {
      //this.alert.error('Please fill-in valid data in all fields & try again.');
      this.gotError = true
      this.errorMsg = 'Please fill-in valid data in all fields & try again!';
      this.waiting.save = false;
      return false;
    }
    let params: any = {
      // planId: this.dataForm.value.planId,
      make: this.dataForm.value.make,
      model: this.dataForm.value.model,
      year: this.dataForm.value.year,
      vin: this.dataForm.value.vin
    };
    if (this.dataForm.value.planId !== '') {
      params.planId = this.dataForm.value.planId;
    }
    let saveUpdate;
    if (this.id > -1) {
      saveUpdate = this.ds.update(params);
    } else {
      saveUpdate = this.ds.add(params);
    }
    saveUpdate.subscribe((resp: any) => {
      this.waiting.save = false;
      if (resp.success === true) {
        if (resp.msg == 'Subscription created successfully') {
          window.location.href = resp.data;
        } else {
          //this.alert.success('Car Added Successfully');
          this.subscriptionCarId = resp.data.id
          this.currentStep = 'subscription'
          this.getCarList()
        }

        /* if (this.dataForm.value.id != null) {
           this.dataForm.controls.id.setValue(null);
           this.alert.success('Car Updated Successfully');
         } else {
           this.alert.success('Car Added Successfully');
         }*/
        this.gotError = false
      } else {
        this.alert.error(resp.errors.general as string);
        return;
      }
      // this.modalRef.hide()

      // this.router.navigateByUrl('/member/dashboard');
    });
  }
}
