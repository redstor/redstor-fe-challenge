import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { NgxGalleryModule } from '@kolkov/ngx-gallery';

//Decided to create routes inside Photo as i wanted to save time/// this is still part of lazy loading
const routes: Routes = [
  {
    path: '',
    component: PhotoComponent
  }
];

@NgModule({
  declarations: [PhotoComponent],
  imports: [CommonModule, RouterModule.forChild(routes), MatToolbarModule, MatProgressBarModule, MatCardModule, MatIconModule, NgxGalleryModule ],
  exports: [PhotoComponent]
})
export class PhotoModule {}
