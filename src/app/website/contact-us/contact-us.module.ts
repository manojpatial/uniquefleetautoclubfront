import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { ContactUsComponent } from './contact-us.component';
import { DataService } from './data.service';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ImageCropperModule } from 'ngx-image-cropper';
import {  LazyLoadImageModule } from 'ng-lazyload-image'

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    ImageCropperModule,
    LazyLoadImageModule,
    ReactiveFormsModule,
    ModalModule.forRoot(),
    RouterModule.forChild([{ path: '', component: ContactUsComponent }]),
  ],
  declarations: [ContactUsComponent],
  exports: [ContactUsComponent],
  providers: [DataService],
})
export class ContactUsModule {}
