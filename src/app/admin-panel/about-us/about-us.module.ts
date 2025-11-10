import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutUsComponent } from './about-us.component';
import { ReactiveFormsModule, FormsModule, NgForm } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { QuillModule } from 'ngx-quill';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';
import { DataService } from './data.service';

@NgModule({
  imports: [
    CommonModule,
    AdminSharedModule,
    ReactiveFormsModule,
    FormsModule,
    QuillModule.forRoot(),
    RouterModule.forChild([
        {
            path: '',
            component: AboutUsComponent
        }
    ])
],
  declarations: [AboutUsComponent],
  providers:[DataService]
})
export class AboutUsModule { }
