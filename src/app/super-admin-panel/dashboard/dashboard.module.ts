import { LazyLoadImageModule } from 'ng-lazyload-image';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { DataService } from './data.service';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { DashboardComponent } from './dashboard.component';
import { SuperAdminSharedModule } from '../super-admin-shared/super-admin-shared.module';

@NgModule({
  imports: [
    SharedModule,
    SuperAdminSharedModule,
    ReactiveFormsModule,
    FormsModule,
    LazyLoadImageModule,
    RouterModule.forChild([
      {
        path: '',
        component: DashboardComponent,
      },
    ]),
  ],
  declarations: [DashboardComponent],
  providers: [DataService],
})
export class DashboardModule {}
