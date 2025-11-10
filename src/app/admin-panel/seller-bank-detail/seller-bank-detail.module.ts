import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SellerBankDetailComponent } from './seller-bank-detail.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from "../../website/shared/shared.module";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ImageCropperModule } from 'ngx-image-cropper';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';
import { DataService } from './data.service';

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
    RouterModule.forChild([
        {
            path: '',
            component: SellerBankDetailComponent
        }
    ]),
    SharedModule
],
  declarations: [SellerBankDetailComponent],
  providers:[DataService]
})
export class SellerBankDetailModule { }
