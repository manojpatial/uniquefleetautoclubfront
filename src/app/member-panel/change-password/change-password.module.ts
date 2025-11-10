import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ChangePasswordComponent } from './change-password.component';
import { SharedModule } from '../shared/shared.module';
import { DataService } from './data.service';

const routes: Routes = [{ path: '', component: ChangePasswordComponent }];

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes),
  ],
  providers: [DataService],
  declarations: [ChangePasswordComponent],
  exports: [RouterModule],
})
export class ChangePasswordModule {}
