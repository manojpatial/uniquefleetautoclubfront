import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { DataService } from './data.service';
import { AboutUsComponent } from './about-us.component';

@NgModule({
  imports: [
    SharedModule,
    FormsModule,
    RouterModule.forChild([{ path: '', component: AboutUsComponent }]),
  ],
  declarations: [AboutUsComponent],
  providers:[DataService]
})
export class AboutUsModule {}
