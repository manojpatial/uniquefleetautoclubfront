import { LoaderComponent } from './loader/loader.component';
import { IRatingModule } from 'src/app/libs/irating/irating.module';
import { IAlertsModule } from 'src/app/libs/ialert/ialerts.module';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CgEditorModule } from 'src/app/libs/cg-editor/cg-editor.module';

@NgModule({
  imports: [CommonModule, IAlertsModule, IRatingModule, CgEditorModule],
  declarations: [PageNotFoundComponent, LoaderComponent],
  exports: [LoaderComponent, PageNotFoundComponent],
})
export class SharedModule {}
