import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateComponent } from './state.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';
import { DataService } from './data.service';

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
        component: StateComponent,
      },
    ]),
  ],
  declarations: [StateComponent],
  providers:[DataService]
})
export class StateModule { }
