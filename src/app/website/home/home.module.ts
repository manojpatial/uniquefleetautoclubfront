import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { HomeComponent } from "./home.component";
import { RouterModule } from "@angular/router";
import { LayoutModule } from "../layout/layout.module";
import { DataService } from "./data.service";
import { SharedModule } from "../shared/shared.module";
import { LazyLoadImageModule } from "ng-lazyload-image";

@NgModule({
    imports : [
        CommonModule,
        SharedModule,
        LazyLoadImageModule,
        RouterModule.forChild([
            {
                path : '',
                component : HomeComponent
            }
        ])
    ],
    declarations : [
        HomeComponent
    ],
    providers:[DataService]
})
export class HomeModule{}