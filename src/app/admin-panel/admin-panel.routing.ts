import { NotAuthorizedComponent } from './admin-shared/not-authorized/not-authorized.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminGuard } from '../auth/admin-guard';
import { AdminPanelComponent } from './admin-panel.component';
import { PermissionsGuard } from '../auth/permission-guard';

const routes: Routes = [
  {
    path: '',
    component: AdminPanelComponent,
    canActivate: [AdminGuard],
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
    component: AdminPanelComponent,
    canActivate: [AdminGuard],
    children: [
      {
        path: 'dashboard',
        canActivate: [AdminGuard],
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
        path: 'members',
        canActivate: [AdminGuard, PermissionsGuard],
        data: { permissions: ['member-user-list'] },
        loadChildren: () =>
          import('./users/member/member.module').then(
            (mod) => mod.MemberModule
          ),
      },
      {
        path: 'sale-persons',
        canActivate: [AdminGuard, PermissionsGuard],
        data: { permissions: ['seller-user-list'] },
        loadChildren: () =>
          import('./users/sales-person/sales-person.module').then(
            (mod) => mod.SalesPersonModule
          ),
      },
      {
        path: 'service-stations',
        canActivate: [AdminGuard, PermissionsGuard],
        data: { permissions: ['service-station-list'] },
        loadChildren: () =>
          import('./service-stations/service-stations.module').then(
            (mod) => mod.ServiceStationsModule
          ),
      },
      {
        path: 'plans',
        canActivate: [AdminGuard, PermissionsGuard],
        data: { permissions: ['subscription-plan-list'] },
        loadChildren: () =>
          import('./plans/plans.module').then((mod) => mod.PlansModule),
      },
      {
        path: 'contact-us-inquiries',
        canActivate: [AdminGuard, PermissionsGuard],
        data: { permissions: ['contact-us-user-list'] },
        loadChildren: () =>
          import('./contact-inqueries/contact-inqueries.module').then(
            (mod) => mod.ContactInQueries
          ),
      },
      {
        path: 'send-email',
        canActivate: [AdminGuard, PermissionsGuard],
        data: { permissions: ['send-email'] },
        loadChildren: () =>
          import('./send-email/send-email.module').then(
            (mod) => mod.SendEmailModule
          ),
      },
      {
        path: 'random-user-inquiries',
        canActivate: [AdminGuard, PermissionsGuard],
        data: { permissions: ['contact-us-list'] },
        loadChildren: () =>
          import('./random-user-inquiries/random-user-inquiries.module').then(
            (mod) => mod.RandomUserInquiriesModule
          ),
      },
      {
        path: 'change-password',
        canActivate: [AdminGuard],
        data: { permissions: ['change-password'] },
        loadChildren: () =>
          import('./change-password/change-password.module').then(
            (mod) => mod.ChangePasswordModule
          ),
      },
      {
        path: 'news',
        canActivate: [AdminGuard],
        data: { permissions: ['news-list'] },
        loadChildren: () =>
          import('./news/news.module').then(
            (mod) => mod.NewsModule
          ),
      },
      {
        path: 'testimonial',
        canActivate: [AdminGuard],
        data: { permissions: ['testimonial-list'] },
        loadChildren: () =>
          import('./testimonial/testimonial.module').then(
            (mod) => mod.TestimonialModule
          ),
      },
      {
        path: 'faqs',
        canActivate: [AdminGuard],
        data: { permissions: ['page-detail'] },
        loadChildren: () =>
          import('./faqs/faqs.module').then(
            (mod) => mod.FaqsModule
          ),
      },
      {
        path: 'privacy-policy',
        canActivate: [AdminGuard],
        data: { permissions: ['page-detail'] },
        loadChildren: () =>
          import('./privacy-policy/privacy-policy.module').then(
            (mod) => mod.PrivacyPolicyModule
          ),
      },
      {
        path: 'state',
        canActivate: [AdminGuard],
        data: { permissions: ['page-detail'] },
        loadChildren: () =>
          import('./state/state.module').then(
            (mod) => mod.StateModule
          ),
      },
      {
        path: 'sub-admin',
        canActivate: [AdminGuard],
        data: { permissions: ['subadmin-list'] },
        loadChildren: () =>
          import('./sub-admin/sub-admin.module').then(
            (mod) => mod.SubAdminModule
          ),
      },
      {
        path: 'settings',
        canActivate: [AdminGuard],
        data: { permissions: ['settings-detail'] },
        loadChildren: () =>
          import('./settings/settings.module').then(
            (mod) => mod.SettingsModule
          ),
      },
      {
        path: 'terms-of-service',
        canActivate: [AdminGuard],
        data: { permissions: ['page-detail'] },
        loadChildren: () =>
          import('./terms-of-service/terms-of-service.module').then(
            (mod) => mod.TermsOfServiceModule
          ),
      },
      {
        path: 'affiliate-program',
        canActivate: [AdminGuard],
        data: { permissions: ['page-detail'] },
        loadChildren: () =>
          import('./affiliate-program/affiliate-program.module').then(
            (mod) => mod.AffiliateProgramModule
          ),
      },
      {
        path: 'sale-persons/bank-details',
        canActivate: [AdminGuard],
        data: { permissions: ['bank-detail-list'] },
        loadChildren: () =>
          import('./seller-bank-detail/seller-bank-detail.module').then(
            (mod) => mod.SellerBankDetailModule
          ),
      },
      {
        path: 'members/subscription',
        canActivate: [AdminGuard],
        data: { permissions: ['member-list'] },
        loadChildren: () =>
          import('./members-subscription/members-subscription.module').then(
            (mod) => mod.MembersSubscriptionModule
          ),
      },
      {
        path: 'withdrawal-request',
        canActivate: [AdminGuard],
        data: { permissions: ['withdrawal-requests-list'] },
        loadChildren: () =>
          import('./withdrawal-request/withdrawal-request.module').then(
            (mod) => mod.WithdrawalRequestModule
          ),
      },
      {
        path: 'about-us',
        canActivate: [AdminGuard],
        data: { permissions: ['page-detail'] },
        loadChildren: () =>
          import('./about-us/about-us.module').then(
            (mod) => mod.AboutUsModule
          ),
      },
      {
        path: 'testimonial-management',
        canActivate: [AdminGuard],
        data: { permissions: ['testimonial-list'] },
        loadChildren: () =>
          import('./testimonial-management/testimonial-management.module').then(
            (mod) => mod.TestimonialManagementModule
          ),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminPanelRoutes { }
