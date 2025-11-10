import { DomSanitizer, SafeHtml } from '@angular/platform-browser'
import { DataService } from './data.service'
import { ApiService } from './../../services/api.service'
import { Component, OnInit } from '@angular/core'
import { Router } from '@angular/router'

@Component({
  selector: 'app-affiliate-program',
  templateUrl: './affiliate-program.component.html',
  styleUrls: ['./affiliate-program.component.scss']
})
export class AffiliateProgramComponent implements OnInit {
  pageName: string
  contents: any = ''
  lang: any
  loadingStatus = false
  content = ''
  code: 'affiliate'
  constructor(
    public api: ApiService,
    private ds: DataService,
    public router: Router,
    private sanitizer: DomSanitizer
  ) {

  }

  ngOnInit() {
    this.loadingStatus = true
    const params = {
      keyword: 'affiliate program'
    }
    this.ds.getContent(params).subscribe((resp: any) => {
      if (resp.success === true) {
        if (resp.data !== null) {
          this.loadingStatus = false
          this.contents = resp.data[`content`]
        }
        resp.data.forEach((e: any) => {
          if (e.pageName === 'Affiliate Program') {
            this.content = e.content
            this.pageName = e.pageName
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

