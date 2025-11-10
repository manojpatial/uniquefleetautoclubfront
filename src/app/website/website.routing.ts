import { PageNotFoundComponent } from './shared/page-not-found/page-not-found.component';
import { WebsiteComponent } from './website.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NoAuthGuard } from '../auth/no-auth-guard';

const routes: Routes = [
  {
    path: '',
    component: WebsiteComponent,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        loadChildren: () =>
          import('./home/home.module').then((mod) => mod.HomeModule),
      },
      {
        path: 'subscription',
        loadChildren: () =>
          import('./subscription/subscription.module').then(
            (mod) => mod.SubscritionModule
          ),
      },
      {
        path: 'about-us',
        loadChildren: () =>
          import('./about-us/about-us.module').then((mod) => mod.AboutUsModule),
      },
      {
        path: 'contact-us',
        loadChildren: () =>
          import('./contact-us/contact-us.module').then(
            (mod) => mod.ContactUsModule
          ),
      },
      {
        path: 'login',
        canActivate: [NoAuthGuard],
        loadChildren: () =>
          import('./login/login.module').then((mod) => mod.LoginModule),
      },
      {
        path: 'signup',
        canActivate: [NoAuthGuard],
        loadChildren: () =>
          import('./sign-up/registration/registration.module').then(
            (mod) => mod.RegistrationModule
          ),
      },
      {
        path: 'signup-affiliate',
        canActivate: [NoAuthGuard],
        loadChildren: () =>
          import('./sign-up/registration/registration.module').then(
            (mod) => mod.RegistrationModule
          ),
      },
      
      {
        path: 'news',
        loadChildren: () =>
          import('./news/news.module').then(
            (mod) => mod.NewsModule
          ),
      },
      {
        path: 'faqs',
        loadChildren: () =>
          import('./faqs/faqs.module').then((mod) => mod.FaqsModule),
      },
      {
        path: 'privacy-policy',
        loadChildren: () =>
          import('./privacy-policy/privacy-policy.module').then((mod) => mod.PrivacyPolicyModule),
      },
      {
        path: 'terms-of-service',
        loadChildren: () =>
          import('./terms-of-service/terms-of-service.module').then((mod) => mod.TermsOfServiceModule),
      },
      {
        path: 'affiliate-program',
        loadChildren: () =>
          import('./affiliate-program/affiliate-program.module').then((mod) => mod.AffiliateProgramModule),
      },
      {
        path: 'service-station',
        loadChildren: () =>
          import('./service-station/service-station.module').then((mod) => mod.ServiceStationModule),
      },
      {
        path: 'forgot-password',
        canActivate: [NoAuthGuard],
        loadChildren: () =>
          import('./forgot-password/forgot-password.module').then(
            (mod) => mod.ForgotPasswordModule
          ),
      },

      {
        path: 'registration-success',
        loadChildren: () =>
          import('./sign-up/signup-success/signup-success.module').then(
            (mod) => mod.SignupSuccessModule
          ),
      },
      {
        path: 'reset-password/:code',
        canActivate: [NoAuthGuard],
        loadChildren: () =>
          import('./reset-password/reset-password.module').then(
            (mod) => mod.ResetPasswordModule
          ),
      },

      {
        path: 'registration-success',
        loadChildren: () =>
          import('./sign-up/signup-success/signup-success.module').then(
            (mod) => mod.SignupSuccessModule
          ),
      },
      {
        path: 'reset-password/:code',
        canActivate: [NoAuthGuard],
        loadChildren: () =>
          import('./reset-password/reset-password.module').then(
            (mod) => mod.ResetPasswordModule
          ),
      },
      {
        path: 'set-password/:code',
        canActivate: [NoAuthGuard],
        loadChildren: () =>
          import('./set-password/set-password.module').then(
            (mod) => mod.SetPasswordModule
          ),
      },
      {
        path: 'verify-email/:code',
        loadChildren: () =>
          import('./verify-email/verify-email.module').then(
            (mod) => mod.VerifyEmailModule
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
export class WebsiteRoutes {}
