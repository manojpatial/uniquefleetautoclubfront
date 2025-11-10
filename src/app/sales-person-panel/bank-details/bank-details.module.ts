import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BankDetailsComponent } from './bank-details.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { ProfileComponent } from '../profile/profile.component';
import { SalesPersonSharedModule } from '../sales-person-shared/sales-person-shared.module';
import { DataService } from './data.service';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    NgSelectModule,
    ReactiveFormsModule,
    ModalModule.forRoot(),
    SalesPersonSharedModule,
    RouterModule.forChild([
    {
        path : '',
        component : BankDetailsComponent
    },
  ])],
  declarations: [BankDetailsComponent],
  providers:[DataService]
})
export class BankDetailsModule { }
