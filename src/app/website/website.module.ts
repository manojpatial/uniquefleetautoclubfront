import { WebsiteService } from './../services/website.service';
import { SharedModule } from './shared/shared.module';
import { NgModule } from '@angular/core';
import { WebsiteComponent } from './website.component';
import { WebsiteRoutes } from './website.routing';
import { IAlertsModule } from '../libs/ialert/ialerts.module';
import { LayoutModule } from './layout/layout.module';
import { ContactUsComponent } from './contact-us/contact-us.component';

@NgModule({
  imports: [WebsiteRoutes, IAlertsModule, WebsiteRoutes, LayoutModule],
  declarations: [WebsiteComponent],
  providers: [WebsiteService],
})
export class WebsiteModule {}
