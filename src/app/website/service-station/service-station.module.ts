import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServiceStationComponent } from './service-station.component';
import { RouterModule } from '@angular/router';
import { DataService } from './data.service';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { SharedModule } from '../shared/shared.module';
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    LazyLoadImageModule,
    RouterModule.forChild([{
      path: '',
      component: ServiceStationComponent
    }])
  ],
  declarations: [ServiceStationComponent],
  providers: [DataService]
})
export class ServiceStationModule { }
