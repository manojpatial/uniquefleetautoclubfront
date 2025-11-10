import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { AdminSharedModule } from '../../admin-shared/admin-shared.module';
import { DataService } from './data.service';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ImageCropperModule } from 'ngx-image-cropper';
import { DetailComponent } from './detail/detial.component';
import { ReferralHistoryComponent } from './referral-history/referral-history.component';
import { PaymentHistoryComponent } from './payment-history/payment-history.component';
import { SalesPersonComponent } from './sales-person.component';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    NgSelectModule,
    FormsModule,
    NgSelectModule,
    AdminSharedModule,
    ImageCropperModule,
    ReactiveFormsModule,
    LazyLoadImageModule,
    ModalModule.forRoot(),
    BsDatepickerModule.forRoot(),
    RouterModule.forChild([
      { path: '', component: SalesPersonComponent },
      {
        path: 'detail',
        component: DetailComponent,
      },
      {
        path: 'referral-history', component: ReferralHistoryComponent,
      },
      {
        path: 'payment-history', component: PaymentHistoryComponent,
      }
    ]),
  ],
  declarations: [SalesPersonComponent, DetailComponent, ReferralHistoryComponent, PaymentHistoryComponent],
  providers: [DataService, DatePipe],
})
export class SalesPersonModule { }
