import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AffiliateProgramComponent } from './affiliate-program.component';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FaqsComponent } from '../faqs/faqs.component';
import { LayoutModule } from '../layout/layout.module';
import { SharedModule } from '../shared/shared.module';
import { DataService } from './data.service';
const routes: Routes = [
  { path: '', component: AffiliateProgramComponent }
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
  declarations: [AffiliateProgramComponent],
  providers: [DataService]
})
export class AffiliateProgramModule { }
