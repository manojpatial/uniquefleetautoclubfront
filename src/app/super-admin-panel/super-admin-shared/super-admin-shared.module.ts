import { IPaginationModule } from '../../libs/ipagination/ipagination.module';
import { BreadcrumsComponent } from './breadcrums/breadcrums.component';
import { NotAuthorizedComponent } from './not-authorized/not-authorized.component';
import { SkeletonTabelLoaderComponent } from './skeleton-tabel-loader/skeleton-tabel-loader.component';
import { NoDataComponent } from './no-data/no-data.component';
import { LoaderComponent } from './loader/loader.component';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SuperAdminSidebarComponent } from './super-admin-sidebar/super-admin-sidebar.component';
import { IAlertsModule } from 'src/app/libs/ialert/ialerts.module';
import { SharedModule } from 'src/app/website/shared/shared.module';
import { StarRatingComponent } from './star-rating/star-rating.component';
import { FilterPipe } from 'src/app/pipes/filter.pipe';

@NgModule({
  imports: [
    IAlertsModule,
    BsDropdownModule.forRoot(),
    CommonModule,
    FormsModule,
    RouterModule,
    SharedModule,
  ],
  declarations: [
    SuperAdminSidebarComponent,
    SkeletonTabelLoaderComponent,
    LoaderComponent,
    NoDataComponent,
    NotAuthorizedComponent,
    BreadcrumsComponent,
    StarRatingComponent,
    // FilterPipe,
  ],
  providers: [],
  exports: [
    SuperAdminSidebarComponent,
    LoaderComponent,
    NoDataComponent,
    IPaginationModule,
    IAlertsModule,
    BsDropdownModule,
    SkeletonTabelLoaderComponent,
    BreadcrumsComponent,
    CommonModule,
    FormsModule,
    RouterModule,
    StarRatingComponent,
    // FilterPipe,
  ],
})
export class SuperAdminSharedModule {}
