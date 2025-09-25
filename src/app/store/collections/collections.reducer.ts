import { ICollection } from '@app/interfaces';
import { createReducer, on } from '@ngrx/store';
import { CollectionsActions } from './collections.actions';

export const collectionsFeatureKey = 'collections';

export interface State {
  collections: ICollection[];
  loading: boolean;
}

export const initialState: State = {
  collections: [],
  loading: false,
};

export const reducer = createReducer(
  initialState,

  on(CollectionsActions.loadCollections, (state) => ({
    ...state,
    loading: true,
  })),

  on(CollectionsActions.loadCollectionsSuccess, (state, { collections }) => ({
    ...state,
    collections,
    loading: false,
  })),

  on(CollectionsActions.loadCollectionsFailure, (state) => ({
    ...state,
    loading: false,
  }))
);
