import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SellerGuard } from '../auth/seller-guard';
import { NotAuthorizedComponent } from './sales-person-shared/not-authorized/not-authorized.component';
import { SalesPersonComponent } from './sales-person-panel.component';

const routes: Routes = [
  {
    path: '',
    component: SalesPersonComponent,
    canActivate: [SellerGuard],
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
    component: SalesPersonComponent,
    canActivate: [SellerGuard],
    children: [
      {
        path: 'dashboard',
        canActivate: [SellerGuard],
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
        path: 'referral-history',
        canActivate: [SellerGuard],
        data: { permissions: [''] },
        loadChildren: () =>
          import('./referral-history/referral-history.module').then(
            (mod) => mod.ReferralHistoryModule
          ),
      },
      {
        path: 'payment-history',
        canActivate: [SellerGuard],
        data: { permissions: [''] },
        loadChildren: () =>
          import('./payment-history/payment-history.module').then(
            (mod) => mod.PaymentHistoryModule
          ),
      },

      {
        path: 'change-password',
        canActivate: [SellerGuard],
        data: { permissions: [''] },
        loadChildren: () =>
          import('./change-password/change-password.module').then(
            (mod) => mod.ChangePasswordModule
          ),
      },
      {
        path: 'profile',
        canActivate: [SellerGuard],
        data: { permissions: [''] },
        loadChildren: () =>
          import('./profile/profile.module').then(
            (mod) => mod.ProfileModule
          ),
      },
      {
        path: 'security',
        canActivate: [SellerGuard],
        data: { permissions: [''] },
        loadChildren: () =>
          import('./security/security.module').then(
            (mod) => mod.SecurityModule
          ),
      },
      {
        path: 'bank-details',
        canActivate: [SellerGuard],
        data: { permissions: [''] },
        loadChildren: () =>
          import('./bank-details/bank-details.module').then(
            (mod) => mod.BankDetailsModule
          ),
      },
      {
        path: 'withdrawal-request/list',
        canActivate: [SellerGuard],
        data: { permissions: [''] },
        loadChildren: () =>
          import('./withdrawal-request/withdrawal-request.module').then(
            (mod) => mod.WithdrawalRequestModule
          ),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SalesPersonPanelRoutes { }
