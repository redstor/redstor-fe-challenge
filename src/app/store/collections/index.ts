export * from './collections.actions';
export * from './collections.effects';
export * from './collections.reducer';
export * from './collections.selectors';
export * from './collections.facade';

import { ActionReducerMap, MetaReducer } from '@ngrx/store';
import { environment } from '@environments/environment';
import * as fromCollections from './collections.reducer';
import * as fromCollectionPhoto from '../collections-list/collections-list.reducer';


export interface State {
  collections: fromCollections.State,
  collectionPhoto: fromCollectionPhoto.State
}

export const reducers: ActionReducerMap<State> = {
  collections: fromCollections.collectionsReducer,
  collectionPhoto: fromCollectionPhoto.collectionPhotosReducer
};

export const metaReducers: MetaReducer<State>[] = !environment.production ? [] : [];
