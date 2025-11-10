import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestimonialManagementComponent } from './testimonial-management.component';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { ImageCropperModule } from 'ngx-image-cropper';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';
import { RouterModule } from '@angular/router';
import { ModalModule } from 'ngx-bootstrap/modal';
import { DataService } from './data.service';

@NgModule({
  imports: [
    CommonModule,
    ImageCropperModule,
    LazyLoadImageModule,
    AdminSharedModule,
    ReactiveFormsModule,
    FormsModule,
    ModalModule.forRoot(),
    RouterModule.forChild([{ path: '', component:TestimonialManagementComponent }])
  ],
  declarations: [TestimonialManagementComponent],
  providers:[DataService]
})
export class TestimonialManagementModule { }
