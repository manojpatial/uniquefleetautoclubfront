import { DomSanitizer, SafeHtml } from '@angular/platform-browser'
import { DataService } from './data.service'
import { ApiService } from './../../services/api.service'
import { Component, OnInit } from '@angular/core'

@Component({
  selector: 'app-terms-and-conditions',
  templateUrl: './terms-and-conditions.component.html',
  styleUrls: ['./terms-and-conditions.component.css']
})
export class TermsAndConditionsComponent implements OnInit {
    contents: any = ''
    lang: any
    loadingStatus = false
    content = ''

  constructor(
    private api: ApiService,
    private ds: DataService,
    private sanitizer: DomSanitizer
  ) {
    this.lang = this.api.translate('website.terms-conditions')
    this.lang.subscribe((d: any) => {
        this.lang = d
    })
   }

   ngOnInit() {
    this.loadingStatus = true
    const params = {
        route: 'terms-and-conditions'
    }
    this.ds.getContent(params).subscribe((resp: any) => {
        if (resp.success === true) {
            if (resp.data !== null) {
                this.loadingStatus = false
                this.contents = resp.data[`content_${this.api.getCurrentLang()}`]
            }
            resp.data.forEach((e: any) => {
                if (e.route === 'terms-and-conditions') {
                    this.content = e.content
                }

            })
        }
    })
}

transformHtml(htmlTextWithStyle: any): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(htmlTextWithStyle)
}

}
