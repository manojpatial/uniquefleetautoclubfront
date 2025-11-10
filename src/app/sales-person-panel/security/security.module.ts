import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SecurityComponent } from './security.component';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { SalesPersonSharedModule } from '../sales-person-shared/sales-person-shared.module';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    SalesPersonSharedModule,
    ModalModule.forRoot(),
    ReactiveFormsModule,
    NgSelectModule,
    BsDatepickerModule.forRoot(), 
     RouterModule.forChild([
      {
          path : '',
          component : SecurityComponent
      },
      
  ])
  ],
  declarations: [SecurityComponent]
})
export class SecurityModule { }
