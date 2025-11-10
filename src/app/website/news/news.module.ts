import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsComponent } from './news.component';
import { RouterModule } from '@angular/router';
import { DataService } from './data.service';
import { DetailComponent } from './detail/detail.component';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { SharedModule } from '../shared/shared.module';
import { ListComponent } from './list/list.component';

@NgModule({
  imports : [
      CommonModule,
      SharedModule,
      LazyLoadImageModule,
      RouterModule.forChild([
        { path: '', component: ListComponent },
        {
          path: 'detail',
          component: DetailComponent,
        },
      ])
  ],
  declarations : [
     NewsComponent,ListComponent,DetailComponent
  ],
  providers: [DataService]
})
export class NewsModule { }
