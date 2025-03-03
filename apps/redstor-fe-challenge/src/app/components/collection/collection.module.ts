import { MatProgressBarModule } from '@angular/material/progress-bar';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { CollectionComponent } from './collection.component';
import { BreadcrumbsComponent } from '../../shared/breadcrumbs/breadcrumbs.component';
import { CollectionRoutingModule } from './collection-routing.module';
import { TranslateModule } from '@ngx-translate/core';
import { GalleryComponent } from '../../shared/gallery/gallery.component';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { CollectionsEffects, collectionsFeatureKey, reducer } from '../../store';
@NgModule({
  declarations: [CollectionComponent],
  imports: [
    CommonModule,
    MatProgressBarModule,
    BreadcrumbsComponent,
    CollectionRoutingModule,
    TranslateModule,
    GalleryComponent,
    StoreModule.forFeature(collectionsFeatureKey, reducer),
    EffectsModule.forFeature([CollectionsEffects])
  ],
  exports: [CollectionComponent]
})
export class CollectionModule {}
