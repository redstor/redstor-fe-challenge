import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { CollectionsEffects, collectionsReducer, reducers } from '@app/store';
import { MatPaginatorModule } from '@angular/material/paginator';
import { HomeComponent } from './home.component';


//Decided to create routes inside HomeModules as i wanted to save time/// this is still part of lazy loading
const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  }
];

@NgModule({
  declarations: [],

  imports: [
           CommonModule, RouterModule.forChild(routes), 
           StoreModule.forFeature('collections', collectionsReducer), HomeComponent
            //EffectsModule.forRoot(CollectionsListEffects)
  ],
  exports: []
})
export class HomeModule {}
