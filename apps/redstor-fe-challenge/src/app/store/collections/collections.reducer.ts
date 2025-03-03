import { ICollection, IPhoto } from '../../interfaces';
import { createReducer, on } from '@ngrx/store';
import { CollectionsActions } from './collections.actions';

export const collectionsFeatureKey = 'collections';

export interface State {
  collections: ICollection[];
  photos: IPhoto[];
  total: number;
  isLoading: boolean;
}

export const initialState: State = {
  collections: [],
  photos: [],
  total: 0,
  isLoading: true
};

export const reducer = createReducer(
  initialState,
  on(CollectionsActions.loadCollections, state => ({ ...state, isLoading: true })),
  on(CollectionsActions.loadCollectionsSuccess, (state, { collections, total }) => ({ ...state, collections, total, isLoading: false })),
  on(CollectionsActions.loadCollectionsFailure, state => ({ ...state, collections: [], isLoading: false })),
  // Photos
  on(CollectionsActions.loadPhotos, state => ({ ...state, isLoading: true })),
  on(CollectionsActions.loadPhotosSuccess, (state, { photos, total }) => ({ ...state, photos, total, isLoading: false })),
  on(CollectionsActions.loadPhotosFailure, state => ({ ...state, photos: [], isLoading: false }))
);
