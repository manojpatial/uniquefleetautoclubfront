  import { DomSanitizer, SafeHtml } from '@angular/platform-browser'
  import { ApiService } from './../../services/api.service'
  import { Component, OnInit } from '@angular/core'
import { DataService } from './data.service'

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss'],
})
export class AboutUsComponent implements OnInit {
    aboutUsList: any =[]
    lang: any
    dataStatus = 'fetching';
    loadingStatus = false
  constructor(
    private api: ApiService,
    private ds: DataService,
    private sanitizer: DomSanitizer
  ) {
   
  }
  
  ngOnInit() {
    this.loadingStatus = true
    const params={

    }
    this.ds.getData(params).subscribe((resp: any) => {
      if (resp.success) {
        this.loadingStatus = true
        this.aboutUsList = resp.data;
        this.dataStatus = 'done';
        console.log(this.aboutUsList)
      }
    });
  }
  
  transformHtml(htmlTextWithStyle: any): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(htmlTextWithStyle)
  }
  
  }
  