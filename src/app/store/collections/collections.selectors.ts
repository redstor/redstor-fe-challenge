import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromCollections from './collections.reducer';

export namespace CollectionsSelectors {
  export const selectCollectionsFeature = 
  createFeatureSelector<fromCollections.State>(fromCollections.collectionsFeatureKey);

  export const selectCollections = createSelector(
    selectCollectionsFeature,
    (state: fromCollections.State) => state.collections);

  export const selectError = createSelector(
    selectCollectionsFeature,
    (state: fromCollections.State) => state.error
  );

  export const selectTotalPages = createSelector(
    selectCollectionsFeature,
    (state: fromCollections.State) => state.totalPages
  );
}
