import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { QuillEditorComponent } from 'ngx-quill';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { Resp } from 'src/app/interfaces/response';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { ApiService } from 'src/app/services/api.service';
import { ConstantsService } from 'src/app/services/constants.service';
import { DataService } from './data.service';

@Component({
  selector: 'app-send-email',
  templateUrl: './send-email.component.html',
  styleUrls: ['./send-email.component.css']
})
export class SendEmailComponent implements OnInit {
  @ViewChild(QuillEditorComponent, { static: true })
  editor: QuillEditorComponent
  // editorConfig: any = ConstantsService.EDITOR_CONFIG
  //@ViewChild('studentID') select: NgSelectComponent
  dataForm: FormGroup
  editable: boolean = true
  moment = moment
  formData: FormData

  usersList: any = []

  breadCrum = [
      {
          link: '/admin/send-email',
          value: 'Email'
      }
  ]
  waiting: {
      search: boolean
      save: boolean
  }
  editorInstance: any
  actualfile: any
  seletcedFile: any = ''
  filename: any = ''
  constructor(
      public api: ApiService,
      public ds: DataService,
      public cs: ConstantsService,
      public alert: IAlertService,
      private route: ActivatedRoute,
      private router: Router,
      public ui: UIHelpers,
      private fb: FormBuilder
  ) {
      this.dataForm = this.fb.group({
          subject: new FormControl(null, [Validators.required]),
          emailContent: new FormControl(null, [Validators.required]),
          recipients: new FormControl('individual', [Validators.required]),
          ids: new FormControl([], [Validators.required]),
      })
      this.waiting = {
          search: false,
          save: false
      }

      this.route.queryParams.subscribe((param: any) => {
          if (param.ids) {
              const userIds: any = []
              const idsData = param.ids.split(',')
              idsData.forEach((id: any) => {
                  userIds.push(+id)
              })
              this.dataForm.controls.user_ds.setValue(userIds)
          }
      })
  }
  ngOnInit() {
      this.ds.getUsersList().subscribe((resp: any) => {
          this.waiting.search = false
          if (resp.success === true) {
              this.usersList = resp?.data || []
          }
      })
  }
  get g() {
      return this.dataForm.controls
  }


  send() {
    const selectedUserIds = this.dataForm.controls.ids.value || [];

    const hasGroupSelection = selectedUserIds.some(id => ['all', 'members', 'salepersons', 'admins'].includes(id));
    const individualUsers = selectedUserIds.filter(id => !['all', 'members', 'salepersons', 'admins'].includes(id));
    const recipients: string[] = [];

    if (selectedUserIds.includes('all')) {
        recipients.push('all');
    }
    if (selectedUserIds.includes('members')) {
        recipients.push('members');
    }
    if (selectedUserIds.includes('salepersons')) {
        recipients.push('salepersons');
    }
    if (selectedUserIds.includes('admins')) {
        recipients.push('admins');
    }
    if (!recipients.length) {
      recipients.push('individual');
  }
  if (individualUsers.length > 0 && !recipients.includes('individual')) {
      recipients.push('individual');
  }
    this.dataForm.controls.recipients.setValue(recipients);

    
    const params = {
        subject: this.dataForm.controls.subject.value,
        emailContent: this.dataForm.controls.emailContent.value,
        ids: (hasGroupSelection && individualUsers.length === 0) ? null : individualUsers,
        recipients: this.dataForm.controls.recipients.value
    };

    if (this.dataForm.valid) {
        this.waiting.save = true;
        this.ds.send(params).subscribe((resp: Resp<any>) => {
            if (resp.success === true) {
                this.alert.success('Email Sent Successfully');
                this.dataForm.reset();
                Object.keys(this.dataForm.controls).forEach((key) => {
                    this.dataForm.get(key)?.setErrors(null);
                });
                this.filename = '';
                this.waiting.save = false;
                this.dataForm.controls.ids.setValue([]); 
            } else {
                this.alert.error(resp?.errors?.general as string);
                this.waiting.save = false;
                return;
            }
        });
    }
}



  setSuperSeeder(str: string) {
      let index = this.editor.quillEditor?.getSelection(true)?.index // get cursor position
      if (index === undefined) {
          index = 0
      }

      str = ':' + str + ' '
      this.editorInstance.insertText(index, str, 'bold', true)

      // console.log("Content length:",this.g.content.value?.length > 1)
      console.log('Content length:', this.g.content.value?.length)
  }
}

