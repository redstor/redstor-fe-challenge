export * from './collections-list.actions';
export * from './collections-list.effects';
export * from './collections-list.reducer';
export * from './collections-list.selectors';

import { ActionReducerMap, MetaReducer } from '@ngrx/store';
import { environment } from '@environments/environment';
import * as fromCollectionPhoto from '../collections-list/collections-list.reducer';



export interface State {
  collectionPhoto: fromCollectionPhoto.State
}

export const reducers: ActionReducerMap<State> = {
  collectionPhoto: fromCollectionPhoto.collectionPhotosReducer
};

export const metaReducers: MetaReducer<State>[] = !environment.production ? [] : [];
