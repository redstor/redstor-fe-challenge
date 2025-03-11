import { createReducer, on, props } from '@ngrx/store';
import { ICollection } from '../../interfaces';
import { CollectionsActions } from './collections.actions';


export const collectionsFeatureKey = 'collections';

export interface State {
  collections: ICollection[];
  loading: boolean;
  total: number;
}

export const initialState: State = {
  collections: [],
  loading: false,
  total: 0,
};

export const reducer = createReducer(
  initialState,
  on(CollectionsActions.loadCollectionsSuccess,
    (state, { collections, total }) => ({
      ...state,
      collections: [...state.collections, ...collections],
      total: total
    })),
  on(CollectionsActions.loadCollectionsFailure,
    state => ({ ...state, loading: false }))
);
