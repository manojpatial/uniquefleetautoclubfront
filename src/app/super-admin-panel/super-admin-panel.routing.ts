import { NotAuthorizedComponent } from './super-admin-shared/not-authorized/not-authorized.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SuperAdminGuard } from '../auth/super-admin-guard';
import { SuperAdminPanelComponent } from './super-admin-panel.component';

const routes: Routes = [
  {
    path: '',
    component: SuperAdminPanelComponent,
    canActivate: [SuperAdminGuard],
    children: [
      {
        path: 'not-authorized',
        component: NotAuthorizedComponent,
      },
      {
        path: 'samples',
        data: { permissions: [''] },
        loadChildren: () =>
          import('../general-modules/documentation/documentation.module').then(
            (mod) => mod.DocumentationModule
          ),
      },
    ],
  },
  {
    path: '',
    component: SuperAdminPanelComponent,
    canActivate: [SuperAdminGuard],
    children: [
      {
        path: 'dashboard',
        canActivate: [SuperAdminGuard],
        data: { permissions: [''] },
        loadChildren: () =>
          import('./dashboard/dashboard.module').then(
            (mod) => mod.DashboardModule
          ),
      },
      {
        path: 'not-authorized',
        component: NotAuthorizedComponent,
      },

      {
        path: 'users',
        canActivate: [SuperAdminGuard],
        data: { permissions: [''] },
        loadChildren: () =>
          import('./users/users.module').then((mod) => mod.UsersModule),
      },
      {
        path: 'sub-admin',
        canActivate: [SuperAdminGuard],
        data: { permissions: [''] },
        loadChildren: () =>
          import('./sub-admin/sub-admin.module').then((mod) => mod.SubAdminModule),
      },
      {
        path: 'user-roles',
        canActivate: [SuperAdminGuard],
        data: { permissions: [''] },
        loadChildren: () =>
          import('./user-roles/user-roles.module').then(
            (mod) => mod.UserRolesModule
          ),
      },

      {
        path: 'change-password',
        canActivate: [SuperAdminGuard],
        data: { permissions: [''] },
        loadChildren: () =>
          import('./change-password/change-password.module').then(
            (mod) => mod.ChangePasswordModule
          ),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SuperAdminPanelRoutes { }
