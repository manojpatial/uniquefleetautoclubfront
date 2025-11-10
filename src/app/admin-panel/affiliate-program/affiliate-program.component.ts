 import { IAlertService } from '../../libs/ialert/ialerts.service'
  import { ApiService } from '../../services/api.service'
  import { Component, OnInit } from '@angular/core'
  import { ConstantsService } from 'src/app/services/constants.service'
  import { Resp } from 'src/app/interfaces/response'
  import { QuillEditorComponent } from 'ngx-quill'
import { DataService } from './data.service'
  

  @Component({
    selector: 'app-affiliate-program',
    templateUrl: './affiliate-program.component.html',
    styleUrls: ['./affiliate-program.component.css']
  })
  export class AffiliateProgramComponent implements OnInit {
      editorInstance: any
      editor: QuillEditorComponent
      dataStatus = 'fetching';
      editorConfig = {}
      dataToSend: any = {
        pageName: 'Affiliate Program',
        content: '',
    }
      saveLoading = false
      breadCrum = [
          {
              link: '/admin/affiliate-program',
              value: 'Affiliate Program'
          }
      ]
  
      constructor(
          public api: ApiService,
          public ds: DataService,
          public cs: ConstantsService,
          public alert: IAlertService
      ) {
          // code here
          this.editorConfig = {
              toolbar: [
                  ['bold', 'italic', 'underline', 'strike'], // Basic formatting
                  [{ list: 'ordered' }, { list: 'bullet' }], // Lists
                  [{ indent: '-1' }, { indent: '+1' }], // Indentation
                  [{ align: [] }], // Text alignment
                  ['link'] // Links
              ]
          }
      }
      ngOnInit() {
         
          this.ds.getContent({ keyword: this.dataToSend.pageName }).subscribe((resp: Resp<any>) => {
            this.dataStatus = 'done';
            if (resp.success === true) {
                if (resp.data !== null) {
                    this.dataToSend.id = resp.data[0]?.id || 0
                    this.dataToSend.content = resp.data[0]?.content || ''
                }
            }
        })
      }
      saveContent() {
          this.saveLoading = true
          if (!this.dataToSend.content){
            this.saveLoading = false;
            this.alert.error('Content must be filled.')
            return;
        }
        if (this.dataToSend.id && this.dataToSend.id !== 0) {
              this.ds.updateContent(this.dataToSend).subscribe((resp: Resp<any>) => {
                  this.saveLoading = false
                  if (resp.success === true) {
                      this.alert.success('Content updated successfully!')
                  } else {
                      this.alert.error(resp?.['errors']?.general || '')
                  }
              })
          } else {
            delete this.dataToSend.id
              this.ds.saveContent(this.dataToSend).subscribe((resp: Resp<any>) => {
                  this.saveLoading = false
                  if (resp.success === true) {
                      this.alert.success('Content saved successfully!')
                      this.dataToSend.id = resp.data?.id || 0
                  } else {
                      this.alert.error(resp?.['errors']?.general || '')
                  }
              })
  
          }
      }
      created(editorInstance: any) {
          this.editorInstance = editorInstance
      }
  }
  

