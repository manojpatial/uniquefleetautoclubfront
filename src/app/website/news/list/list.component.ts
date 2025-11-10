  import { Component, OnInit } from '@angular/core';
  import { ApiService } from 'src/app/services/api.service';
  import { Router } from '@angular/router';
import { DataService } from '../data.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
  
 
@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {
    planList: any = [];
    isLoading: boolean = true;
    inprogress: any = [];
    newsList:any=[]
    constructor(
      private ds: DataService,
      private api: ApiService,
      private router: Router,
      private sanitizer: DomSanitizer
    ) {}
    ngOnInit(): void {
      const params={

      }
      this.ds.getNews(params).subscribe((resp: any) => {
        if (resp.success) {
          this.isLoading = false;
          this.newsList = resp.data;
    
        }
      });
    }
    transformHtml(htmlTextWithStyle: any): SafeHtml {
      return this.sanitizer.bypassSecurityTrustHtml(htmlTextWithStyle)
    }
  }
  