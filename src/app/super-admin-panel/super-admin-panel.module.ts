import { SuperAdminSharedModule } from './super-admin-shared/super-admin-shared.module';
import { SharedModule } from '../website/shared/shared.module';
import { NgModule } from '@angular/core';
import { SuperAdminPanelRoutes } from './super-admin-panel.routing';
import { SuperAdminPanelComponent } from './super-admin-panel.component';

@NgModule({
  imports: [SuperAdminSharedModule, SharedModule, SuperAdminPanelRoutes],
  declarations: [SuperAdminPanelComponent],
})
export class SuperAdminPanelModule {}
