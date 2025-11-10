import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsComponent } from './news.component';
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

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    ModalModule.forRoot(),
    ReactiveFormsModule,
    AdminSharedModule,
    NgSelectModule,
    QuillModule.forRoot(),
    RouterModule.forChild([
      {
        path: '',
        component: NewsComponent,
        children: [
          {
            path: 'list',
            component: ListComponent,
          },
          {
            path: 'add',
            component: AddEditComponent,
          },
          {
            path: 'edit',
            component: AddEditComponent,
          },
        ],
      },
    ]),
  ],
  declarations: [NewsComponent,ListComponent,AddEditComponent],
  providers:[DataService]
})
export class NewsModule { }
