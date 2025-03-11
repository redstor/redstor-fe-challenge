import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('@matt-ui/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'collection/:collectionId',
    loadComponent: () => import('@matt-ui/collection/collection.component').then(m => m.CollectionComponent)
  },
  {
    path: 'collection/:collectionId/photo/:photoId',
    loadComponent: () => import('@matt-ui/photo/photo.component').then(m => m.PhotoComponent)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
