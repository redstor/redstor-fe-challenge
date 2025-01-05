import { ICollection } from '@app/interfaces';
import { createReducer, on } from '@ngrx/store';
import { CollectionsActions } from './collections.actions';

export const collectionsFeatureKey = 'collections';

export interface State {
  collections: ICollection[];
  totalPages?: number
  isLoading: boolean;
  error: string | null;
}

export const initialState: State = {
  collections: [],
  totalPages: 0,
  isLoading: false,
  error: null,
};

export const collectionsReducer = createReducer(
  initialState,
  on(CollectionsActions.loadCollectionsSuccess, (state, { collections, totalPages }) => ({
      ...state,
      collections,
      totalPages
    })),
  on(CollectionsActions.loadCollectionsFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error,
  })),
);
