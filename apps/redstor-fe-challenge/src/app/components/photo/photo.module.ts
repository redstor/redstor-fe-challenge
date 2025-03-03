import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { BreadcrumbsComponent } from '../../shared/breadcrumbs/breadcrumbs.component';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { PhoteRoutingModule } from './photo-routing.module';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  declarations: [PhotoComponent],
  imports: [
    CommonModule,
    RouterModule,
    MatProgressBarModule,
    MatCardModule,
    MatIconModule,
    BreadcrumbsComponent,
    PhoteRoutingModule,
    TranslateModule
  ],
  exports: [PhotoComponent]
})
export class PhotoModule {}
