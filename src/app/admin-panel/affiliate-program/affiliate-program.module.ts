import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AffiliateProgramComponent } from './affiliate-program.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { QuillModule } from 'ngx-quill';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';
import { TermsOfServiceComponent } from '../terms-of-service/terms-of-service.component';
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
            component: AffiliateProgramComponent,
        }
    ])
],
  declarations: [AffiliateProgramComponent],
  providers:[DataService]
})
export class AffiliateProgramModule { }
