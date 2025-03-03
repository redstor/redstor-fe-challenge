import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', loadComponent: () => import('../app/components/home/home.component').then(m => m.HomeComponent) },
  {
    path: 'collection/:collectionId',
    loadChildren: () => import('../app/components/collection/collection.module').then(m => m.CollectionModule)
  },
  {
    path: 'collection/:collectionId/photo/:photoId',
    loadChildren: () => import('../app/components/photo/photo.module').then(m => m.PhotoModule)
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
