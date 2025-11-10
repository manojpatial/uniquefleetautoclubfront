import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FaqsComponent } from './faqs.component';
import { DataService } from './data.service';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { QuillModule } from 'ngx-quill';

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
            component: FaqsComponent
        }
    ])
],
declarations: [FaqsComponent],
providers: [DataService]
})
export class FaqsModule { }
