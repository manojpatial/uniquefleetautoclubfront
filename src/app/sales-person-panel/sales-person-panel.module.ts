import { SharedModule } from '../website/shared/shared.module';
import { NgModule } from '@angular/core';
import { SalesPersonComponent } from './sales-person-panel.component';
import { SalesPersonSharedModule } from './sales-person-shared/sales-person-shared.module';
import { SalesPersonPanelRoutes } from './sales-person-panel.routing';

@NgModule({
  imports: [SalesPersonSharedModule, SharedModule, SalesPersonPanelRoutes],
  declarations: [SalesPersonComponent],
})
export class SalesPersonPanelModule { }
