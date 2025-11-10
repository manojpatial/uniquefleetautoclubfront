import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoryComponent } from './history.component';
import { DataService } from './data.service';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from '../shared/shared.module';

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
          component : HistoryComponent
      },
      
  ])
  ],
  declarations: [HistoryComponent],
  providers:[DataService]
})
export class HistoryModule { }
