  import { DomSanitizer, SafeHtml } from '@angular/platform-browser'
  import { DataService } from './data.service'
  import { ApiService } from './../../services/api.service'
  import { Component, OnInit } from '@angular/core'
  
  @Component({
    selector: 'app-faqs',
    templateUrl: './faqs.component.html',
    styleUrls: ['./faqs.component.scss']
  })
  export class FaqsComponent implements OnInit {
    pageName:string
    contents: any = ''
    lang: any
    loadingStatus = false
    content = ''
  constructor(
    private api: ApiService,
    private ds: DataService,
    private sanitizer: DomSanitizer
  ) {
   
  }
  
  ngOnInit() {
    this.loadingStatus = true
    const params = {
        keyword: 'Faqs'
    }
    this.ds.getContent(params).subscribe((resp: any) => {
        if (resp.success === true) {
            if (resp.data !== null) {
                this.loadingStatus = false
                this.contents = resp.data[`content`]
            }
            resp.data.forEach((e: any) => {
                if (e.pageName === 'Faqs') {
                    this.content = e.content
                    this.pageName=e.pageName
                }
  
            })
            this.loadingStatus = false
        }
    })
  }
  
  transformHtml(htmlTextWithStyle: any): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(htmlTextWithStyle)
  }
  
  }
  