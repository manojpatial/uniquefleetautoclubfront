import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { ModalModule } from 'ngx-bootstrap/modal';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { SharedModule } from 'src/app/website/shared/shared.module';
@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    ModalModule.forRoot(),
    ReactiveFormsModule, 
    LazyLoadImageModule,
    NgSelectModule,
    RouterModule.forChild([
      {
          path : '',
          component : DashboardComponent
      },
      
  ])
  ],
  declarations: [DashboardComponent]
})
export class DashboardModule { }
