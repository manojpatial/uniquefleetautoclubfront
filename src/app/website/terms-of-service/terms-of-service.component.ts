import { DomSanitizer, SafeHtml } from '@angular/platform-browser'
import { ApiService } from './../../services/api.service'
import { Component, OnInit } from '@angular/core'
import { DataService } from './data.service'
@Component({
  selector: 'app-terms-of-service',
  templateUrl: './terms-of-service.component.html',
  styleUrls: ['./terms-of-service.component.scss']
})
export class TermsOfServiceComponent implements OnInit {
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
      keyword: 'Terms of Service'
  }
  this.ds.getContent(params).subscribe((resp: any) => {
      if (resp.success === true) {
          if (resp.data !== null) {
              this.loadingStatus = false
              this.contents = resp.data[`content`]
          }
          resp.data.forEach((e: any) => {
              if (e.pageName === 'Terms Of Service') {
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

