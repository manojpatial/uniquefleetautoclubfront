import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SendEmailComponent } from './send-email.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { QuillModule } from 'ngx-quill';
import { AdminSharedModule } from '../admin-shared/admin-shared.module';
import { DataService } from './data.service';

@NgModule({
  imports: [
      AdminSharedModule,
      ReactiveFormsModule,
      FormsModule,
      QuillModule.forRoot(),
      NgSelectModule,
      RouterModule.forChild([
          {
              path: '',
              component: SendEmailComponent
          }
      ])
  ],
  declarations: [SendEmailComponent],
  providers: [DataService]
})
export class SendEmailModule {
}
