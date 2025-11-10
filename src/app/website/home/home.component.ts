import { NgClass } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { DataService } from "./data.service";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  newsList: any = []
  pinnedNewsList: any = []
  isLoading: boolean = true
  testimonialList: any = []
  dataStatus = 'fetching';
  currentIndex: number = 0;
  pinnedNewInd: number = 0
  currentTestIndex: number = 0;
  spinnerSVG = '/assets/images/rolling-main.svg'
  intervalId: any;
  newsPosition: number = 0;
  constructor(
    public ds: DataService,
    private sanitizer: DomSanitizer
  ) { }
  ngOnInit() {
    // Start the interval to change the currentIndex every few seconds
    this.intervalId = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.newsList.length;
      this.applyNewsAnimation()
      this.currentTestIndex = (this.currentTestIndex + 1) % this.testimonialList.length;
      this.applyAnimation()
    }, 5000); // Change every 5 seconds (5000 ms)

    this.ds.getNews().subscribe((resp: any) => {
      if (resp.success) {
        this.newsList = resp.data;
        this.pinnedNewInd = this.newsList.findIndex((n: any) => n.pinned == 1)
        this.currentIndex = this.pinnedNewInd
        this.dataStatus = 'done';
      }
    })

    // this.ds.getPinnedNews().subscribe((resp: any) => {
    //   if (resp.success) {
    //     this.pinnedNewsList = resp.data;
    //     this.isLoading = false
    //   }
    // })

    this.ds.getTestimonial().subscribe((resp: any) => {
      if (resp.success) {
        this.testimonialList = resp.data
        this.dataStatus = 'done';
      }
    })
  }
  ngOnDestroy() {
    // Clear the interval when the component is destroyed to prevent memory leaks
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  transformHtml(htmlTextWithStyle: any): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(htmlTextWithStyle)
  }

  nextNews() {
    if (this.currentIndex < this.newsList.length - 1) {
      this.currentIndex++;
    } else {
      this.currentIndex = 0;
    }
    this.applyNewsAnimation()
  }

  previousNews() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    } else {
      this.currentIndex = this.newsList.length - 1;
    }
    this.applyNewsAnimation()
  }

  goToNews(index: number) {
    this.currentIndex = index;
    this.applyNewsAnimation()
  }

  nextTestimonial() {
    if (this.currentTestIndex < this.testimonialList.length - 1) {
      this.currentTestIndex++;
    } else {
      this.currentTestIndex = 0;
    }
    this.applyAnimation()
  }

  previousTestimonial() {
    if (this.currentTestIndex > 0) {
      this.currentTestIndex--;
    } else {
      this.currentTestIndex = this.testimonialList.length - 1;
    }
    this.applyAnimation()
  }


  goToTestimonial(index: number) {
    this.currentTestIndex = index;
    this.applyAnimation();
  }

  applyAnimation() {
    const container = document.querySelector('.testimonials-container') as HTMLElement;

    // Calculate the translate value based on the current index
    const translateValue = -(this.currentTestIndex * (100 / 3)); // Move one set of three testimonials at a time

    // Apply the transformation to the container
    container.style.transform = `translateX(${translateValue}%)`;
  }


  applyNewsAnimation() {
    const container = document.querySelector('.view-box-wrapper') as HTMLElement;

    // Calculate the translate value based on the current index
    const translateValue = -(this.currentIndex * (100 / 1));

    // Apply the transformation to the container
    container.style.transform = `translateX(${translateValue}%)`;
  }

}