import { Component, OnInit } from "@angular/core";
import { DataService } from "../data.service";
import { ActivatedRoute } from "@angular/router";

@Component({
    selector : 'app-stations',
    templateUrl : './stations.component.html',
    styleUrls : ['./stations.component.scss']
})
export class StationComponent implements OnInit{
    isLoading : boolean = true
    id : number 
    stations : any = []
    spinnerSVG : string = '/assets/images/rolling-main.svg'
    constructor(public ds : DataService,
                private route : ActivatedRoute
    ) {
        this.route.queryParams.subscribe((params) => {
            if (params.id) {
              this.id = params.id;
            }
            if (params) {
              this.getDetail();
            }
        });
    }
    ngOnInit(): void {
        
    }
    getDetail() {
        const params = {
            id : this.id
        }
        this.ds.getDetail(params).subscribe((resp : any) => {
            console.log(resp)
            if(resp.success) {
                this.isLoading = false
                this.stations = resp.data.service_stations
            }
        })
    }
}