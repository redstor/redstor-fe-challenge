import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CollectionComponent } from './collection.component';
import { MatIconModule } from '@angular/material/icon';
import { StoreModule } from '@ngrx/store';
import { collectionPhotosReducer } from '@app/store/collections-list';

const routes: Routes = [
  {
    path: '',
    component: CollectionComponent
  }
];

@NgModule({
  declarations: [CollectionComponent],
  imports: [CommonModule, RouterModule.forChild(routes), MatToolbarModule, MatProgressBarModule, MatCardModule, MatIconModule,
      StoreModule.forFeature('collectionPhoto', collectionPhotosReducer),
  ],
  exports: [CollectionComponent]
})
export class CollectionModule {}
