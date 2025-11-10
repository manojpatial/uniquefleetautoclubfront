import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersComponent } from './users.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { RouterModule } from '@angular/router';
import { DataService } from './data.service';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { PersonalInfoComponent } from './personal-info/personal-info.component';
import { UsersListComponent } from './users-list/users-list.component';
import { StepsTemplateComponent } from './steps-template/steps-template.component';
import { PermissionsComponent } from './permissions/permissions.component';
import { RolesComponent } from './roles/roles.component';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { SuperAdminSharedModule } from '../super-admin-shared/super-admin-shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SuperAdminSharedModule,
    SharedModule,
    NgSelectModule,
    ModalModule.forRoot(),
    BsDatepickerModule.forRoot(),
    RouterModule.forChild([
      {
        path: '',
        component: UsersComponent,
        children: [
          {
            path: 'list',
            component: UsersListComponent,
          },
          {
            path: 'personal-info',
            component: PersonalInfoComponent,
          },
          {
            path: 'permissions',
            component: PermissionsComponent,
          },
          {
            path: 'roles',
            component: RolesComponent,
          },
        ],
      },
    ]),
  ],
  declarations: [
    UsersComponent,
    UsersListComponent,
    PersonalInfoComponent,
    PermissionsComponent,
    StepsTemplateComponent,
    RolesComponent,
  ],
  providers: [DataService],
})
export class UsersModule {
  // code here
}
