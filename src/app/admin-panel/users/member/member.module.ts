import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { AdminSharedModule } from '../../admin-shared/admin-shared.module';
import { DataService } from './data.service';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { DetailComponent } from './detail/detial.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ImageCropperModule } from 'ngx-image-cropper';
import { MemberComponent } from './member.component';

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
    RouterModule.forChild([
      { path: '', component: MemberComponent },
      { path: 'detail', component: DetailComponent },
    ]),
  ],
  declarations: [MemberComponent, DetailComponent],
  providers: [DataService],
})
export class MemberModule {}
