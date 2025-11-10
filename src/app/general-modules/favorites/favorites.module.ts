import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritesComponent } from './favorites.component';
import { LayoutModule } from 'src/app/website/layout/layout.module';
import { RouterModule } from '@angular/router';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { BuyerSharedModule } from 'src/app/buyer-panel/buyer-shared/buyer-shared.module';

@NgModule({
  declarations: [FavoritesComponent],
  imports: [
    CommonModule,
    LayoutModule,
    BuyerSharedModule,
    LazyLoadImageModule,

    RouterModule.forChild([
      {
        path: '',
        component: FavoritesComponent,
      },
    ]),
  ],
})
export class FavoritesModule {}
