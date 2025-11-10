import { Component, HostListener, OnInit } from '@angular/core'
import { Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
@Component({
    selector: 'app-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
   ngOnInit(): void {
     
   }

   scrollToElement($element: any) {
    const element = document.querySelector($element)
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
            inline: 'nearest'
        })
    }
}
}
