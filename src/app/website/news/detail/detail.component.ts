import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { DataService } from '../data.service';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent implements OnInit {
  pageName: string = 'News';
  content: any = '';
  lang: any;
  loadingStatus = false;
  id: number | null = null;

  constructor(
    private api: ApiService,
    private ds: DataService,
    private sanitizer: DomSanitizer,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.loadingStatus = true;
    this.id = Number(this.route.snapshot.queryParamMap.get('id')) || null;

    if (this.id !== null) {
      this.getNewsDetail(this.id);
    } else {
      this.loadingStatus = false;
    }
  }

  getNewsDetail(id: number) {
    const params = { id: id };
    this.ds.getNews(params).subscribe((resp: any) => {
      this.loadingStatus = false;
      if (resp.success === true) {
        console.log(resp.data)
        const newsItem = resp.data.find((item: any) => item.id === id);
        console.log('News Item:', newsItem);
        if (newsItem) {
          this.content = newsItem.description;
        } 
      }
    });
  }

  transformHtml(htmlTextWithStyle: any): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(htmlTextWithStyle);
  }
}
