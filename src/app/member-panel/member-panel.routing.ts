import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MemberPanelComponent } from './member-panel.component';
import { PageNotFoundComponent } from './shared/page-not-found/page-not-found.component';
import { MemberPanelGuard } from '../auth/member-guard';

const routes: Routes = [
  {
    path: '',
    component: MemberPanelComponent,
    canActivate: [MemberPanelGuard],
    children: [
      {
        path: '',
        redirectTo: 'subscription',
        pathMatch: 'full',
      },
      {
        path: 'subscription',
        loadChildren: () =>
          import('./subscription/subscription.module').then(
            (mod) => mod.SubscritionModule
          ),
      },
      {
        path: 'change-password',
        loadChildren: () =>
          import('./change-password/change-password.module').then(
            (mod) => mod.ChangePasswordModule
          ),
      },
      {
        path: 'profile',
        loadChildren: () =>
          import('./profile/profile.module').then(
            (mod) => mod.ProfileModule
          ),
      },
      {
        path: 'security',
        loadChildren: () =>
          import('./security/security.module').then(
            (mod) => mod.SecurityModule
          ),
      },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./dashboard/dashboard.module').then(
            (mod) => mod.DashboardModule
          ),
      },
      {
        path: 'history',
        loadChildren: () =>
          import('./history/history.module').then(
            (mod) => mod.HistoryModule
          ),
      },
      {
        path: '**',
        component: PageNotFoundComponent,
        data: { message: 'From Website' },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MemberPanelRoutes {}
