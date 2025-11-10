import { Component, OnInit, TemplateRef } from '@angular/core';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { ApiService } from '../../services/api.service';
import { Router, ActivatedRoute } from '@angular/router';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { DataService } from './data.service';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss'],
})
export class ContactUsComponent implements OnInit {
  thumbnailModalRef: BsModalRef
  id: any = -1
  thmbnailChangedEvent: any
  croppedThumbnail: any
  thumbnailImage: string = ''
  thumbnail: any = '/assets/images/no_image.PNG'
  spinnerSVG = '/assets/images/rolling-main.svg'
  contactForm: FormGroup;
  dataForm: FormGroup;
  modalTitle: string;
  modalRef: BsModalRef;
  inprogress: boolean = false;
  testimonialInprogress: boolean = false
  filename: 'Upload File'
  selectedId: any = -1
  selectedIndex: number
  selectedFile: any
  saveLoading: boolean = false
  user: boolean = false
  currentRating: number = 0
  constructor(
    private api: ApiService,
    private router: Router,
    private fb: FormBuilder,
    public ui: UIHelpers,
    public alert: IAlertService,
    private ms: BsModalService,
    private route: ActivatedRoute,
    public ds: DataService
  ) { }

  ngOnInit() {
    if (this.api.isAuthenticated()) {
      this.user = true
    }
    console.log(this.user)
    this.contactForm = this.fb.group({
      name: new FormControl('', this.user ? [] : [Validators.required]),
      email: new FormControl('', this.user ? [] : [Validators.required, Validators.email]),
      message: new FormControl('', [Validators.required]),
    });
    this.dataForm = this.fb.group({
      id: new FormControl(null),
      description: new FormControl('', [Validators.required]),
      rating: [0, [Validators.required, Validators.min(0), Validators.max(5)]],
    });
  }
  save(f: any) {
    this.testimonialInprogress = true
    if (this.dataForm.invalid) {
      this.testimonialInprogress = false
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

  onRatingChange(newRating: number): void {
    this.currentRating = newRating;  // Update the current rating when user selects a new one
    this.dataForm.controls['rating'].setValue(this.currentRating);
  }

  sendCall(formData: FormData, f: any): void {
    let saveUpdate = this.ds.add(formData)
    saveUpdate.subscribe((resp: any) => {
      if (resp.success === true) {
        this.testimonialInprogress = false
        this.inprogress = false
        this.alert.success('Added Successfully!!')
        this.dataForm.reset()
        this.modalRef.hide()
        this.currentRating = 0
      } else {
        this.alert.error(resp.errors?.general as string)
      }
    })
  }
  get g() {
    return this.contactForm.controls;
  }
  get d() {
    return this.dataForm.controls;
  }

  submitMessage(f: any) {
    this.inprogress = true;

    if (this.user) {
      this.contactForm.patchValue({
        name: null,
        email: null,
      });
    }
    if (this.contactForm.status === 'INVALID') {
      this.alert.error('Please fill-in valid data in all fields & try again.');
      this.inprogress = false;
      return;
    }
    this.ds.contactUs(this.contactForm.value).subscribe((resp: any) => {
      this.inprogress = false;
      if (resp.success) {
        this.alert.success('Message sent successfully!!');
        f.resetForm();
      } else {
        this.alert.error(resp.errors.general);
      }
    });
  }

  openModal(formModal: any) {
    this.modalTitle = 'Testimonial';
    this.modalRef = this.ms.show(formModal, {
      class: 'modal-md modal-dialog-centered back-office-panel',
      backdrop: 'static',
      ignoreBackdropClick: true,
      keyboard: false,
    });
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
  browseThumbnailImage() {
    document.getElementById('thubnail-file')?.click()
  }
  cancel(f: any) {
    this.dataForm.reset();
    this.modalRef.hide();
    this.currentRating = 0
  }
}
