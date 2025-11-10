import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrivacyPolicyComponent } from './privacy-policy.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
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
            component: PrivacyPolicyComponent
        }
    ])
],
declarations: [PrivacyPolicyComponent],
providers: [DataService]
})
export class PrivacyPolicyModule { }
