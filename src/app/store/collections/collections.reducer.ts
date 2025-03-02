import { ICollection } from '@app/interfaces';
import { createReducer, on } from '@ngrx/store';
import { CollectionsActions } from '@app/store';

export const collectionsFeatureKey = 'collections';

export interface State {
  collections: ICollection[];
}

export const initialState: State = {
  collections: []
};

export const reducer = createReducer(
  initialState,
  on(CollectionsActions.loadCollectionsSuccess, (state, { collections }) => ({ ...state, collections }))
);
