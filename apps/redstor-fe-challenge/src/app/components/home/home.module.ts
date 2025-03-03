import { NgModule } from '@angular/core';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { CollectionsEffects, collectionsFeatureKey, reducer } from '../../store';

@NgModule({
  imports: [StoreModule.forFeature(collectionsFeatureKey, reducer), EffectsModule.forFeature([CollectionsEffects])],
  exports: []
})
export class HomeModule {}
