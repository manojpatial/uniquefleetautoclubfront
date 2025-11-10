import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WithdrawalRequestComponent } from './withdrawal-request.component';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ImageCropperModule } from 'ngx-image-cropper';
import { AdminSharedModule } from 'src/app/admin-panel/admin-shared/admin-shared.module';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { SalesPersonSharedModule } from '../sales-person-shared/sales-person-shared.module';
import { DataService } from './data.service';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    SalesPersonSharedModule,
    ImageCropperModule,
    LazyLoadImageModule,
    ReactiveFormsModule,
    FormsModule,
    ModalModule.forRoot(),
    RouterModule.forChild([
      {
          path : '',
          component : WithdrawalRequestComponent
      },
      
  ])
  ],
  declarations: [WithdrawalRequestComponent],
  providers:[DataService]
})
export class WithdrawalRequestModule { }
