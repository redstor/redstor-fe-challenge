import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CollectionComponent } from '@app/components';
import { MatIconModule } from '@angular/material/icon';
import { MattUiComponent } from 'matt-ui';

const routes: Routes = [
  {
    path: ':collectionId',
    component: CollectionComponent,
    children: [

    ]
  }
]
@NgModule({
  declarations: [CollectionComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    MatToolbarModule,
    MatProgressBarModule,
    MatCardModule,
    MatIconModule,
    MattUiComponent
  ],
  exports: [CollectionComponent]
})
export class CollectionModule {}
