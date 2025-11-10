import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestimonialComponent } from './testimonial.component';
import { RouterModule } from '@angular/router';
import { ListComponent } from './list/list.component';
import { AddEditComponent } from './add-edit/add-edit.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';
import { DataService } from './data.service';
import { QuillModule } from 'ngx-quill';
import { ImageCropperModule } from 'ngx-image-cropper';
import { LazyLoadImageModule } from 'ng-lazyload-image';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    ModalModule.forRoot(),
    ReactiveFormsModule,
    AdminSharedModule,
    NgSelectModule,
    ImageCropperModule,
    LazyLoadImageModule,
    QuillModule.forRoot(),
    RouterModule.forChild([
      {
        path: '',
        component: TestimonialComponent,
        children: [
          {
            path: 'list',
            component: ListComponent,
          },
          {
            path: 'add-edit',
            component: AddEditComponent,
          },

        ],
      },
    ]),
  ],
  declarations: [TestimonialComponent,ListComponent,AddEditComponent],
  providers:[DataService]
})
export class TestimonialModule { }
