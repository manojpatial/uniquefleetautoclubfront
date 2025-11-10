import { SharedModule } from './../../shared/shared.module'
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { DataService } from './data.service'
import { NgModule } from '@angular/core'
import { RegistrationComponent } from './registration.component'
import { RouterModule } from '@angular/router'
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker'
import { NgSelectModule } from '@ng-select/ng-select'
// import { NgxMaskModule } from 'ngx-mask'


@NgModule({
    imports: [
        SharedModule,
        ReactiveFormsModule,
        NgSelectModule,
        FormsModule,
        BsDatepickerModule.forRoot(),
        RouterModule.forChild([
            { path: '', component: RegistrationComponent }
        ])
    ],
    declarations: [RegistrationComponent],
    providers: [DataService]
})
export class RegistrationModule { }
