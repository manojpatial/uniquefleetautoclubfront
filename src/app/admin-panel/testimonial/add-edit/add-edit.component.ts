import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { BreadCrum } from 'src/app/interfaces/breadCrum';
import { Pagination, Resp } from 'src/app/interfaces/response';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { ApiService } from 'src/app/services/api.service';
import { ConstantsService } from 'src/app/services/constants.service';
import { DataService } from '../data.service';

@Component({
  selector: 'app-add-edit',
  templateUrl: './add-edit.component.html',
  styleUrls: ['./add-edit.component.css']
})
export class AddEditComponent implements OnInit {
  thumbnailModalRef: BsModalRef;
  dataStatus = 'fetching';
  croppedThumbnail: any;
  thmbnailChangedEvent: any;
  showImages: boolean = false
  updated: boolean = false
  imageIds: any = []
  thumbnail: any = '/assets/images/no_image.PNG'
  spinnerSVG = '/assets/images/rolling-main.svg'
  selectedIndex: number
  selectedFile: any
  testimonialsList: any = []
  detail: any

  loginLoading = false
  modalRef: BsModalRef
  filename: 'Upload File'
  selectedId: any = -1
  thumbnailImage: string = ''
  id: any = -1
  saveLoading = false
  selectedTestimonial: any = ''
  title: string = ''
  waiting: {
    save: boolean
  }
  breadCrum = [
    {
      link: '/admin/testimonial/list',
      value: 'Testimonial Management',
      param: ''
    }
  ]
  dataForm: any;
  constructor(
    private ms: BsModalService,
    public ds: DataService,
    private fb: FormBuilder,
    public ui: UIHelpers,
    private alert: IAlertService,
    public router: Router,
    private route: ActivatedRoute,
    private modal: BsModalService,
    public api: ApiService) {

    this.id = this.route.snapshot.queryParamMap.get('id');

    this.dataForm = this.fb.group({
      id: new FormControl(null),
      name: new FormControl(null, Validators.required),
      description: new FormControl(null, Validators.required),
      rating: [null, [Validators.required, Validators.min(0), Validators.max(5)]],
    })
    if (this.id == -1) {
      this.breadCrum.push({
        link: '/admin/testimonial/add-edit',
        value: 'Add Testimonial',
        param: ''
      })
  }
    if (this.id > -1) {
      this.breadCrum.push({
        link: '/admin/testimonial/add-edit',
        value: 'Edit Testimonial',
        param: ''
      })
  }
  }

  ngOnInit(): void {
    this.getDetails()

    if (this.id == -1) {
      this.title = 'Add Testimonial'
    } else {
      this.title = 'Edit Testimonial'
    }
  }

  getDetails() {
    this.ds.getDetail({ id: this.id }).subscribe((resp: Resp<any>) => {
      this.dataStatus = 'done';
      if (resp.success) {
        this.detail = resp.data;
        this.dataForm.patchValue(this.detail);

      }
    })
  }

  save(f: any) {
    this.saveLoading = true

    if (this.dataForm.invalid) {
      this.loginLoading = false
      this.saveLoading = false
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
          formData.append('image', imageFile)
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
    saveUpdate.subscribe((resp: any) => {
      if (resp.success === true) {
        this.saveLoading = false
        if (this.id > 0) {
          this.alert.success('Updated Successfully!!')
          this.router.navigate(['admin/testimonial/list'])
        } else {
          this.alert.success('Added Successfully!!')
          this.router.navigate(['admin/testimonial/list'])
        }

        this.id = resp.data.id


        f.resetForm()

        this.selectedTestimonial = ''

      } else {
        this.loginLoading = false
        this.alert.error(resp.errors?.general as string)
      }
    })
  }

  get g() {
    return this.dataForm.controls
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
  browseThumbnailImage() {
    document.getElementById('thubnail-file')?.click()
  }



  cropComplete() {
    this.thumbnailImage = URL.createObjectURL(this.croppedThumbnail);
    this.thumbnailModalRef.hide()
  }

  // cropComplete() {
  //   console.log('Selected Type:', this.selectedType);
  //   console.log('Cropped Thumbnail:', this.croppedThumbnail);
  //   if (this.selectedType === 'image1') {
  //       this.image1 = URL.createObjectURL(this.croppedThumbnail);
  //   } else if (this.selectedType === 'image2') {
  //       this.image2 = URL.createObjectURL(this.croppedThumbnail);
  //   } else if (this.selectedType === 'image3') {
  //       this.image3 = URL.createObjectURL(this.croppedThumbnail);
  //   }
  //   this.selectedType = '';
  //   this.thumbnailModalRef.hide();
}

