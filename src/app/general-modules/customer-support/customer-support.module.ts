import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerSupportComponent } from './customer-support.component';
import { LayoutModule } from 'src/app/website/layout/layout.module';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [CustomerSupportComponent],
  imports: [
    CommonModule,
    LayoutModule,
    RouterModule.forChild([
      {
        path: '',
        component: CustomerSupportComponent,
      },
    ]),
    ReactiveFormsModule,
  ],
})
export class CustomerSupportModule {}
