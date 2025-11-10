import { PageNotFoundComponent } from './website/shared/page-not-found/page-not-found.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'superadmin',
    loadChildren: () =>
      import('./super-admin-panel/super-admin-panel.module').then(
        (mod) => mod.SuperAdminPanelModule
      ),
  },
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin-panel/admin-panel.module').then(
        (mod) => mod.AdminPanelModule
      ),
  },
  {
    path: 'member',
    loadChildren: () =>
      import('./member-panel/member-panel.module').then(
        (mod) => mod.MemberPanelModule
      ),
  },
  {
    path: 'sales-person',
    loadChildren: () =>
      import('./sales-person-panel/sales-person-panel.module').then(
        (mod) => mod.SalesPersonPanelModule
      ),
  },
  {
    path: '',
    loadChildren: () =>
      import('./website/website.module').then((mod) => mod.WebsiteModule),
  },
  {
    path: '**',
    component: PageNotFoundComponent,
    data: { message: 'From ROOT' },
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutes { }
