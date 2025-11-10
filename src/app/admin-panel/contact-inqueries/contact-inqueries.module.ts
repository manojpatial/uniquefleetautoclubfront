import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactInQueriesComponent } from './contact-inqueries.component';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';
import { DataService } from './data.service';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ImageCropperModule } from 'ngx-image-cropper';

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
    RouterModule.forChild([{ path: '', component: ContactInQueriesComponent }]),
  ],
  declarations: [ContactInQueriesComponent],
  providers: [DataService],
})
export class ContactInQueries {}
