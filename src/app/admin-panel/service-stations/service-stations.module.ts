import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { SharedModule } from 'src/app/website/shared/shared.module'
import { AdminSharedModule } from '../admin-shared/admin-shared.module'
import { ModalModule } from 'ngx-bootstrap/modal'
import { RouterModule } from '@angular/router'
import { DataService } from './data.service'
import { ImageCropperModule } from 'ngx-image-cropper'
import { LazyLoadImageModule } from 'ng-lazyload-image'
import { ServiceStationsComponent } from './service-stations.component'

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    AdminSharedModule,
    ImageCropperModule,
    LazyLoadImageModule,
    ModalModule.forRoot(),
    RouterModule.forChild([{ path: '', component: ServiceStationsComponent }])
  ],
  declarations: [ServiceStationsComponent],
  providers: [DataService]
})
export class ServiceStationsModule { }
