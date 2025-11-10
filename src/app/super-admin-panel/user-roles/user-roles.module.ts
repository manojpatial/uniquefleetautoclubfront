import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RolesComponent } from './roles/roles.component';
import { RouterModule } from '@angular/router';
import { DataService } from './data.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { SuperAdminSharedModule } from '../super-admin-shared/super-admin-shared.module';

@NgModule({
  imports: [
    SuperAdminSharedModule,
    ReactiveFormsModule,
    SharedModule,
    FormsModule,
    ModalModule.forRoot(),
    CommonModule,
    RouterModule.forChild([
      {
        path: '',
        component: RolesComponent,
      },
    ]),
  ],
  declarations: [RolesComponent],
  providers: [DataService],
})
export class UserRolesModule {}
