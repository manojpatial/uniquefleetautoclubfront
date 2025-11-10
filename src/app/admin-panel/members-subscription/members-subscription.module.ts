import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MembersSubscriptionComponent } from './members-subscription.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { ModalModule } from 'ngx-bootstrap/modal';
import { QuillModule } from 'ngx-quill';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';
import { DetailComponent } from './detail/detail.component';
import { ListComponent } from './list/list.component';
import { DataService } from './data.service';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';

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
    BsDatepickerModule.forRoot(),
    RouterModule.forChild([
      {
        path: '',
        component: MembersSubscriptionComponent,
        children: [
          {
            path: 'list',
            component: ListComponent,
          },
          {
            path: 'detail',
            component:DetailComponent,
          },
        ]
        }
        ])
      ],
  declarations: [MembersSubscriptionComponent,ListComponent,DetailComponent],
  providers:[DataService]
})
export class MembersSubscriptionModule { }
