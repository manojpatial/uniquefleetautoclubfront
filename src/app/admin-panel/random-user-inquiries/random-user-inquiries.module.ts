import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomUserInquiriesComponent } from './random-user-inquiries.component';
import { DataService } from './data.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ImageCropperModule } from 'ngx-image-cropper';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    NgSelectModule,
    FormsModule,
    AdminSharedModule,
    ImageCropperModule,
    ReactiveFormsModule,
    LazyLoadImageModule,
    ModalModule.forRoot(),
    BsDatepickerModule.forRoot(),
    RouterModule.forChild([{ path: '', component: RandomUserInquiriesComponent }]),
  ],
  declarations: [RandomUserInquiriesComponent],
  providers: [DataService],
})
export class RandomUserInquiriesModule { }
