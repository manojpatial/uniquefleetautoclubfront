import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubAdminComponent } from './sub-admin.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ImageCropperModule } from 'ngx-image-cropper';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';
import { DataService } from './data.service';
import { DetailComponent } from './detail/detail.component';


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
      { path: '', component: SubAdminComponent },
      { path: 'detail', component: DetailComponent },
  ])
],
  declarations:[SubAdminComponent,DetailComponent],
  providers:[DataService]
})
export class SubAdminModule { }
