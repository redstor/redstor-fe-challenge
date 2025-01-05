
import * as fromCollectionPhoto from './collections-list.reducer';
import { createFeatureSelector, createSelector } from '@ngrx/store';


export namespace CollectionsPhotoSelectors {

export const selectCollectionPhotosFeature = 
createFeatureSelector<fromCollectionPhoto.State>
// Select photos
(fromCollectionPhoto.collectionPhotoFeatureKey);

export const selectPhotos = createSelector(
  selectCollectionPhotosFeature,
  (state: fromCollectionPhoto.State) => state.photos
);

// Select loading state
export const selectIsLoading = createSelector(
  selectCollectionPhotosFeature,
  (state: fromCollectionPhoto.State) => state.isLoading
);

// Select error state
export const selectError = createSelector(
  selectCollectionPhotosFeature,
  (state: fromCollectionPhoto.State) => state.error
);
}
