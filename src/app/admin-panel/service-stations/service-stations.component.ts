import { Component, OnDestroy, OnInit, TemplateRef } from '@angular/core'
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms'
import { ActivatedRoute, Router } from '@angular/router'
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal'
import { Subject } from 'rxjs'
import { UIHelpers } from 'src/app/helpers/ui-helpers'
import { LoaderOptionsObject } from 'src/app/interfaces/loaderOptions'
import { debounceTime, distinctUntilChanged } from 'rxjs/operators'
import { Pagination, Resp } from 'src/app/interfaces/response'
import { IAlertService } from 'src/app/libs/ialert/ialerts.service'
import { ApiService } from 'src/app/services/api.service'
import { ConstantsService } from 'src/app/services/constants.service'
import { DataService } from './data.service'
@Component({
  selector: 'app-service-stations',
  templateUrl: './service-stations.component.html',
  styleUrls: ['./service-stations.component.css']
})
export class ServiceStationsComponent implements OnDestroy, OnInit {
  loader = false
  imageUrl = ''
  dataStatus = 'fetching'
  serviceStationsList: Array<any> = []
  selectedIndex: number
  selectedFile: any
  modalRef: BsModalRef
  pagination: Pagination<any>
  searchKeyword = ''
  selectedStatus = ''
  searchKeyword$: Subject<string> = new Subject<string>()
  searchKeywordSub: any
  modalTitle = ''
  loginLoading = false
  moverLoading = false
  dataForm: FormGroup
  spinnerSVG = '/assets/images/rolling-main.svg'
  thumbnailModalRef: BsModalRef
  thmbnailChangedEvent: any
  croppedThumbnail: any
  thumbnailImage: string = ''
  categoriesList: Array<any> = []
  thumbnail: any = '/assets/images/no_image.PNG'
  category: any = []
  imageChangedEvent: any = ''
  itemList: Array<any> = []
  filename: 'Upload File'
  selectedId: any = -1
  selectedService: any = ''

  filters = {
    keyword: '',
    status: '',
    page: 1,
    perPage: 10,
  }
  breadCrum = [
    {
      link: '/admin/service-stations',
      value: 'Service Stations'
    }
  ]
  loaderOptions: LoaderOptionsObject = ConstantsService.createLoaderConfig(5, 4, 1)

  waiting: {
    search: boolean
    save: boolean
    userStatus: Array<any>
  }

  constructor(
    public ds: DataService,
    private fb: FormBuilder,
    public ui: UIHelpers,
    private alert: IAlertService,
    public router: Router,
    private route: ActivatedRoute,
    private ms: BsModalService,
    public api: ApiService
  ) {
    this.waiting = {
      search: false,
      save: false,
      userStatus: []
    }

    this.dataForm = this.fb.group({
      id: new FormControl(null),
      title: new FormControl('', Validators.required),
      // phone: new FormControl(null, Validators.required),
      // address: new FormControl(null, Validators.required),
      status: new FormControl('Active'),
    })

    this.route.queryParams.subscribe((params) => {
      if (params.page) {
        this.filters.page = params.page
      }
      if (params.keyword) {
        this.filters.keyword = params.keyword
      }
      if (params) {
        this.search()
      }
    })
  }

  ngOnInit(): void {
    this.searchKeywordSub = this.searchKeyword$
      .pipe(debounceTime(1000), distinctUntilChanged())
      .subscribe((searchKeyword) => {
        this.filters.page = 1
        this.search()
      })

  }
  setPagination(page: any) {
    this.filters.page = page
    this.router.navigate(['/admin/service-stations'], {
      queryParams: this.filters,
      replaceUrl: true
    })
  }

  searchKeywordChange(value: string) {
    this.searchKeyword$.next(value)
  }

  search(): void {
    this.waiting.search = true
    this.filters.keyword = this.searchKeyword
    this.ds.getList(this.filters).subscribe((resp: Resp<Pagination>) => {
      this.waiting.search = false
      if (resp.success === true) {
        this.serviceStationsList = resp.data.data || []
        this.pagination = resp.data as Pagination<any>
        this.dataStatus = 'done'
      }
    })
  }

  openModal(formModal: any, id: number, index: number) {
    this.modalTitle = 'Add New Service Station'
    this.selectedIndex = index
    this.selectedId = id
    if (index > -1) {
      this.modalTitle = 'Edit Service Station'
      this.selectedService = this.serviceStationsList[index]
      this.selectedId = id
      this.selectedIndex = index
      this.dataForm.patchValue(this.selectedService)
    }
    this.modalRef = this.ms.show(formModal, {
      class: 'modal-md modal-dialog-centered back-office-panel',
      backdrop: 'static',
      ignoreBackdropClick: true,
      keyboard: false
    })
  }

  save(f: any) {
    this.loginLoading = true

    if (this.dataForm.invalid) {
      this.loginLoading = false
      this.alert.error('Please fill-in valid data in all fields & try again.')
      return
    }

    const requiredPromises: Array<any> = []
    const formData = this.api.jsonToFormData(this.dataForm.value)
    if (this.thumbnailImage) {
      const thumbnailPromise = fetch(this.thumbnailImage)
        .then((res) => res.blob())
        .then((blob) => {
          const imageFile = new Blob([blob])
          formData.append('logo', imageFile)
        })
      requiredPromises.push(thumbnailPromise)
      Promise.all(requiredPromises).then((_) => this.sendCall(formData, f))
    } else {
      this.sendCall(formData, f)
    }
  }

  sendCall(formData: FormData, f: any): void {
    let saveUpdate = this.ds.add(formData)
    if (this.dataForm.value.id !== null) {
      saveUpdate = this.ds.update(formData)
    }
    saveUpdate.subscribe((resp: Resp) => {
      if (resp.success === true) {
        this.loginLoading = false
        if (this.selectedId > 0) {
          this.alert.success('Updated Successfully!!')
          this.serviceStationsList[this.selectedIndex] = resp.data
          this.selectedService = resp.data
        } else {
          this.serviceStationsList.push(resp.data)
          this.alert.success('Added Successfully!!')
        }

        this.thumbnailImage = ''
        f.resetForm()
        this.g.status.setValue('Active')
        this.modalRef.hide()
        this.selectedId = -1
        this.selectedService = ''
      } else {
        this.loginLoading = false
        this.alert.error(resp.errors?.general as string)
      }
    })
  }

  get g() {
    return this.dataForm.controls
  }

  cancelButton(f: any) {
    f.resetForm()
    this.modalRef.hide()
    this.selectedIndex = -1
    this.thumbnailImage = ''
    this.selectedId = -1
    this.selectedService = ''
  }

  statusConfirmingModal(changeStatus: TemplateRef<any>, id: number, ind: number, status: string) {
    this.selectedId = id
    this.selectedIndex = ind
    this.selectedStatus = status
    this.modalRef = this.ms.show(changeStatus, {
      class: 'modal-md modal-dialog-centered back-office-panel',
      backdrop: 'static',
      ignoreBackdropClick: true,
      keyboard: false
    })
  }
  changeStatusActive() {
    this.waiting.userStatus[this.selectedIndex] = true
    const params = {
      id: this.selectedId
    }
    this.ds.activate(params).subscribe((resp: Resp) => {
      this.waiting.userStatus[this.selectedIndex] = false
      if (resp.success === true) {
        this.alert.success('Status Changes Active Successfully')
        this.modalRef.hide()
        this.serviceStationsList[this.selectedIndex].status = this.selectedStatus
      } else {
        this.alert.error(resp?.message || '')
      }
    })
  }

  changeStatusInactive() {
    this.waiting.userStatus[this.selectedIndex] = true
    const params = {
      id: this.selectedId
    }
    this.ds.deactivate(params).subscribe((resp: Resp) => {
      this.waiting.userStatus[this.selectedIndex] = false
      if (resp.success === true) {
        this.alert.success('Status Changes Inactive Successfully')
        this.serviceStationsList[this.selectedIndex].status = this.selectedStatus
        this.modalRef.hide()
      } else {
        this.alert.error(resp?.message || '')
      }
    })
  }
  delete() {
    this.waiting.save = true
    const param = {
      id: this.selectedId
    }
    this.ds.delete(param).subscribe((resp: Resp) => {
      this.waiting.save = false
      if (resp.success === false) {
        this.alert.error(resp?.message as string)
        this.modalRef.hide()
        return
      }
      this.serviceStationsList.splice(this.selectedIndex, 1)
      this.modalRef.hide()
      this.alert.success('Deleted Successfully!!')
    })
  }

  confirmDelModal(template: TemplateRef<any>, id: number, index: any) {
    this.selectedId = id
    this.selectedIndex = index
    this.modalRef = this.ms.show(template, {
      class: 'modal-sm modal-dialog-centered back-office-panel'
    })
  }

  cancelRegionButton(f: any) {
    this.modalRef.hide()
    f.resetForm()
  }

  ngOnDestroy(): void {
    this.searchKeywordSub.unsubscribe()
  }

  browseThumbnailImage() {
    document.getElementById('thubnail-file')?.click()
  }

  openThumbnailModal(event: any, contentRef: TemplateRef<any>) {
    this.thmbnailChangedEvent = event
    const file = event.target.files[0]
    const allowedExtensions = ['png', 'jpg', 'jpeg']
    this.selectedFile = file
    this.filename = file.name
    const extension = file.name.split('.').pop().toLowerCase()
    const fileSize = file.size / 1024 / 1024
    if (fileSize > 3) {
      this.alert.error('File size must not exceed 3MB')
    } else if (allowedExtensions.indexOf(extension) < 0) {
      this.alert.error('Format type is invalid. Required formats are PNG,JPG,JPEG')
    } else {
      this.thumbnailModalRef = this.ms.show(contentRef, {
        class: 'modal-md modal-dialog-centered back-office-panel'
      })
      const reader = new FileReader()
      reader.onload = () => {
        this.thumbnail = reader.result as string
      }
      reader.readAsDataURL(file)
    }
  }

  cropComplete() {
    this.thumbnailImage = URL.createObjectURL(this.croppedThumbnail);
    this.thumbnailModalRef.hide()
  }
}
