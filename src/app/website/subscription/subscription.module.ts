import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { SubscriptionComponent } from "./subscription.component";
import { DataService } from "./data.service";
import { SharedModule } from "../shared/shared.module";
import { StationComponent } from "./stations/stations.component";
import { LazyLoadImageModule } from "ng-lazyload-image";
import { SubscriptionSuccessComponent } from "./subscription-success/subscription-success.component";
import { SubscriptionCancelComponent } from "./subscription-cancel/subscription-cancel.component";

@NgModule({
    imports : [
        CommonModule,
        SharedModule,
        LazyLoadImageModule,
        RouterModule.forChild([
            {
                path : '',
                component : SubscriptionComponent
            },
            {
                path : 'stations',
                component : StationComponent
            },
            {
                path : 'success/:id',
                component : SubscriptionSuccessComponent
            },
            {
                path : 'cancel',
                component : SubscriptionCancelComponent
            }
        ])
    ],
    declarations : [
        SubscriptionComponent,StationComponent,
        SubscriptionCancelComponent,
        SubscriptionSuccessComponent
    ],
    providers: [DataService]
})
export class SubscritionModule{}