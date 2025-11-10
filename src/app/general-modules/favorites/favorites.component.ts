import { Component, OnInit } from '@angular/core';
import { DataService } from './data.service';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss'],
})
export class FavoritesComponent implements OnInit {
  productData: any[] = [];
  spinnerSVG = '/assets/images/rolling.svg';
  dataStatus = 'fetching';

  constructor(public ds: DataService, public alert: IAlertService, public router: Router) {
    ds.getList().subscribe((resp) => {
      this.productData = resp.data;
      this.dataStatus = 'done';
    });
  }

  onDelete(id: any) {
    this.ds.delete({ id: id }).subscribe((resp) => {
      if (resp.success == true) {
        this.alert.success('Product Remove Successfully From Wishlist');
      }
      this.ds.getList().subscribe((resp) => {
        this.productData = resp.data;
      });
    });
  }
  shoppingWizard(event: Event,prod : any){
    event.stopPropagation();
    this.onDelete(prod.id)
    // this.router.navigate(['/shopping-wizard'])
  }

  ngOnInit(): void {}
}
