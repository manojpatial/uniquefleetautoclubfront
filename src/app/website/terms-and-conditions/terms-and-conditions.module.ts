import { DataService } from './data.service'
import { RouterModule, Routes } from '@angular/router'
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { SharedModule } from './../shared/shared.module'
import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { TermsAndConditionsComponent } from './terms-and-conditions.component'


const routes: Routes = [
    { path: '', component: TermsAndConditionsComponent }
]

@NgModule({
    imports: [
        CommonModule,
        SharedModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule.forChild(routes)
    ],
    declarations: [TermsAndConditionsComponent],
    providers: [DataService]
})
export class TermsAndConditionsModule { }
