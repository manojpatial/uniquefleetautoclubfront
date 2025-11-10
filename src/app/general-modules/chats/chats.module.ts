import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { DataService } from './data.service'
import { LazyLoadImageModule } from 'ng-lazyload-image'
import { QuillModule } from 'ngx-quill'
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker'
import { ModalModule } from 'ngx-bootstrap/modal'
import { ImageCropperModule } from 'ngx-image-cropper'
import { RouterModule } from '@angular/router'
import { SharedModule } from 'src/app/website/shared/shared.module'
import { InAppMessagesComponent as ChatsComponent } from './chats'
import { AdminSharedModule } from 'src/app/admin-panel/admin-shared/admin-shared.module'

@NgModule({
    imports: [
        CommonModule,
        LazyLoadImageModule,
        SharedModule,
        QuillModule.forRoot(),
        AdminSharedModule,
        FormsModule,
        BsDatepickerModule.forRoot(),
        ModalModule.forRoot(),
        ReactiveFormsModule,
        ImageCropperModule,
        RouterModule.forChild([{ path: '', component: ChatsComponent }])
    ],
    declarations: [ChatsComponent],
    providers: [DataService]
})
export class ChatsModule { }
