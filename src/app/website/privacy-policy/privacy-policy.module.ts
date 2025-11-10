import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrivacyPolicyComponent } from './privacy-policy.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { LayoutModule } from '../layout/layout.module';
import { SharedModule } from '../shared/shared.module';
import { DataService } from './data.service';
const routes: Routes = [
  { path: '', component: PrivacyPolicyComponent }
]
@NgModule({
  imports: [
    CommonModule,
        SharedModule,
        LayoutModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule.forChild(routes)
    
  ],
  declarations: [PrivacyPolicyComponent],
  providers:[DataService]
})
export class PrivacyPolicyModule { }
