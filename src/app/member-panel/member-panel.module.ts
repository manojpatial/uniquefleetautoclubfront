import { NgModule } from "@angular/core";
import { MemberPanelComponent } from "./member-panel.component";
import { CommonModule } from "@angular/common";
import { LayoutModule } from "./layout/layout.module";
import { SharedModule } from "./shared/shared.module";
import { MemberPanelRoutes } from "./member-panel.routing";
import { IAlertsModule } from "../libs/ialert/ialerts.module";

@NgModule({
    declarations : [MemberPanelComponent],
    imports : [
        CommonModule,
        LayoutModule,
        SharedModule,
        MemberPanelRoutes,
        IAlertsModule
    ]
})
export class MemberPanelModule{}