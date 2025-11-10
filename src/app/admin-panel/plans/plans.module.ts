import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlansComponent } from './plans.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';
import { DataService } from './data.service';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
  imports: [
    SharedModule,
    CommonModule,
    FormsModule,
    ModalModule.forRoot(),
    ReactiveFormsModule,
    AdminSharedModule,
    NgSelectModule,
    RouterModule.forChild([
      {
        path: '',
        component: PlansComponent,
        // children: [
        //   {
        //     path: 'plans',
        //     component: PlansComponent,
        //   },
        // ],
      },
    ]),
  ],
  declarations: [PlansComponent],
  providers: [DataService],
})
export class PlansModule { }
