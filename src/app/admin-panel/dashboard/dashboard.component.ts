import { IAlertService } from '../../libs/ialert/ialerts.service';
import { ApiService } from '../../services/api.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { DataService } from './data.service';

@Component({
  selector: 'app-driver-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  constructor(
    public api: ApiService,
    public ds: DataService,
  ) {
  }

  ngOnInit() {
   
  }
}
