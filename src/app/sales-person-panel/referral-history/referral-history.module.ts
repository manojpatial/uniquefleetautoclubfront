import { LazyLoadImageModule } from 'ng-lazyload-image';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { DataService } from './data.service';
import { ReferralHistoryComponent } from './referral-history.component';
import { ListComponent } from './list/list.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { QuillModule } from 'ngx-quill';
import { SalesPersonSharedModule } from '../sales-person-shared/sales-person-shared.module';

@NgModule({
  imports: [
    SharedModule,
    CommonModule,
    FormsModule,
    NgSelectModule,
    ReactiveFormsModule,
    SalesPersonSharedModule,
    LazyLoadImageModule,
    ModalModule.forRoot(),
    QuillModule.forRoot(),
    RouterModule.forChild([
      {
        path: '',
        component: ReferralHistoryComponent,
        children: [
          {
            path: 'list',
            component: ListComponent,
          },
        ],
      },
    ]),
  ],
  declarations: [ReferralHistoryComponent, ListComponent],
  providers: [DataService],
})
export class ReferralHistoryModule { }
