import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { SellerIPaginationComponent } from './seller-ipagination.component'

@NgModule({
    imports: [
        CommonModule
    ],
    declarations: [SellerIPaginationComponent],
    exports: [SellerIPaginationComponent]
})
export class SellerIPaginationModule { }
