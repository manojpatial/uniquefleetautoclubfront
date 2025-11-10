import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { ConstantsService } from 'src/app/services/constants.service';
import { DataService } from './data.service';
import { Country, State, City } from 'country-state-city';
@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss'],
})
export class RegistrationComponent implements OnInit {
  inprogress: boolean = false;
  regForm: FormGroup;
  country = Country.getCountryByCode('US');
  states = State.getStatesOfCountry(this.country.isoCode);
  cities = null;
  pageTitle: string = 'SignUp';
  isEmailVerified: boolean = false;
  selectedCountry: any;
  selectedState: any;
  selectedCity: any;
  stateList: any = []
  code: string = ''
  constructor(
    private ds: DataService,
    private router: Router,
    public ui: UIHelpers,
    private alert: IAlertService,
    public cs: ConstantsService,
    private route: ActivatedRoute
  ) {
    if (this.route.snapshot.queryParamMap.has('code')) {
      this.pageTitle = 'Affiliate Registration';
      this.code = this.route.snapshot.queryParamMap.get('code');
    }
    if (this.router.url == '/signup-affiliate') {
      this.pageTitle = 'Affiliate Registration';
    }
  }
  ngOnInit() {

    this.regForm = new FormGroup({
      firstName: new FormControl(null, [Validators.required]),
      lastName: new FormControl(null, [Validators.required]),
      city: new FormControl(null, [Validators.required]),
      zip: new FormControl(null, [Validators.required]),
      stateId: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [
        Validators.required,
        Validators.email,
      ]),
      phone: new FormControl(null, [Validators.required, , Validators.pattern(/^\+?[1-9]\d{1,14}$/)]),
      password: new FormControl(null, [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/)]),
      password_confirmation: new FormControl(null, [Validators.required]),
      referralCode: new FormControl(null,),
    });
    this.getStateList()

    if (this.code !== '') {
      this.patchReferralCode()
    }
  }

  patchReferralCode() {
    this.g['referralCode'].patchValue(this.code);
  }

  get g() {
    return this.regForm.controls;
  }
  register(): void {
    this.inprogress = true;
    if (!this.isEmailVerified) {
      this.alert.error('Please check the email verification check box');
      this.inprogress = false;
      return;
    }
    if (this.regForm.invalid) {
      if (this.regForm.invalid) {
        this.alert.error('Please fill in complete data & then try again');
        this.inprogress = false;
        return;
      }
    }
    if (this.regForm.value.password !== this.regForm.value.password_confirmation) {
      this.alert.error('Password does not match');
      this.inprogress = false;
      return;
    }
    let obj = this.regForm.getRawValue()
    let stringData = obj.phone.toString()
    obj.phone = stringData

    this.ds.registration(obj).subscribe((resp: any) => {
      this.inprogress = false;
      if (resp.success === true) {
        this.alert.success('Verification link send to you email address!');
        this.router.navigate(['/login']);
        this.inprogress = false;
      } else {
        this.alert.error(resp.errors.general);
        this.inprogress = false;
      }
    });
  }
  // onCountryChange(event: any, userSelected?: boolean): void {
  //   // const selectedCountryName = event.target.value;
  //   // this.selectedCountry = this.country.find(
  //   //   (country) => country.name === selectedCountryName
  //   // );

  //   if (this.selectedCountry) {
  //     const countryCode = this.selectedCountry.isoCode;
  //     this.states = State.getStatesOfCountry(countryCode);
  //     if (this.regForm.enabled) {
  //       this.g.state.enable();
  //     }
  //   } else {
  //     this.states = [];
  //   }
  //   if (userSelected) {
  //     this.g.state.reset();
  //     this.g.city.reset();
  //   }
  // }
  getStateList() {
    this.ds.getStateList().subscribe((resp: any) => {
      if (resp.success === true) {
        if (resp.data !== null) {
          this.stateList = resp?.data || [];
        }
      }
    });
  }
  onStateChange(event: any, userSelected?: boolean): void {
    const selectedStateName = event.target.value;
    this.selectedState = this.states.find(
      (country) => country.name === selectedStateName
    );

    if (this.selectedState) {
      const stateCode = this.selectedState.isoCode;
      this.cities = City.getCitiesOfState(
        this.country.isoCode,
        stateCode
      );
      if (this.regForm.enabled) {
        this.g.city.enable();
      }
    } else {
      this.cities = [];
    }
    if (userSelected) {
      this.g.city.reset();
    }
  }

}
