import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { SubscriptionComponent } from "./subscription.component";
import { DataService } from "./data.service";

import { LazyLoadImageModule } from "ng-lazyload-image";
import { SharedModule } from "src/app/website/shared/shared.module";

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
            
        ])
    ],
    declarations : [
        SubscriptionComponent
    ],
    providers: [DataService]
})
export class SubscritionModule{}