import { ICollection, IPhoto } from '@app/interfaces';
import { createReducer, on } from '@ngrx/store';
import { CollectionListActions } from './collections-list.actions';

export const collectionPhotoFeatureKey = 'collectionPhoto';

export interface State {
  photos: IPhoto[];
  isLoading: boolean;
  error: string | null;
}

export const initialPhotoState: State = {
  photos: [],
  isLoading: false,
  error: null,
};

export const collectionPhotosReducer = createReducer(
  initialPhotoState,
  on(CollectionListActions.loadCollectionPhotos, (state) => ({
    ...state,
    isLoading: true,
    error: null,
  })),
  
  on(CollectionListActions.loadCollectionPhotosSuccess, (state, { photos }) => ({
    ...state,
    photos,
  })),
  
  on(CollectionListActions.loadCollectionPhotosFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error,
  }))
);


