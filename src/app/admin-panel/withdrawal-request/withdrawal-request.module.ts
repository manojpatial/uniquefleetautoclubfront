import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WithdrawalRequestComponent } from './withdrawal-request.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ImageCropperModule } from 'ngx-image-cropper';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';
import { DataService } from '../dashboard/data.service';
import { TestimonialManagementComponent } from '../testimonial-management/testimonial-management.component';
import { SharedModule } from 'src/app/website/shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    ImageCropperModule,
    LazyLoadImageModule,
    AdminSharedModule,
    ReactiveFormsModule,
    FormsModule,
    ModalModule.forRoot(),
    RouterModule.forChild([{ path: 'list', component: WithdrawalRequestComponent }])
  ],
  declarations: [WithdrawalRequestComponent],
  providers:[DataService]
})
export class WithdrawalRequestModule { }
