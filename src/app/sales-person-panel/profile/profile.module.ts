import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileComponent } from './profile.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { SalesPersonSharedModule } from '../sales-person-shared/sales-person-shared.module';
import { ModalModule } from 'ngx-bootstrap/modal';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    NgSelectModule,
    ReactiveFormsModule,
    ModalModule.forRoot(),
   BsDatepickerModule.forRoot(),
    SalesPersonSharedModule,
    RouterModule.forChild([
    {
        path : '',
        component : ProfileComponent
    },
    
])
  ],
  declarations: [ProfileComponent]
})
export class ProfileModule { }
