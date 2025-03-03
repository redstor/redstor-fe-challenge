import { Injectable, Signal, inject } from '@angular/core';
import { ICollection, IPhoto } from '../../interfaces';
import { Store } from '@ngrx/store';
import { CollectionsSelectors } from './collections.selectors';
import { CollectionsActions } from './collections.actions';

@Injectable({ providedIn: 'root' })
export class CollectionsFacade {
  private readonly store: Store = inject(Store);

  readonly collections$: Signal<ICollection[]> = this.store.selectSignal(CollectionsSelectors.selectCollections);
  readonly photos$: Signal<IPhoto[]> = this.store.selectSignal(CollectionsSelectors.selectPhotos);
  readonly total$: Signal<number> = this.store.selectSignal(CollectionsSelectors.selectTotal);
  readonly isLoading$ = this.store.select(CollectionsSelectors.selectIsLoading);

  loadCollections(page: number, perPage: number) {
    this.store.dispatch(CollectionsActions.loadCollections({ page, perPage }));
  }

  loadPhotosByCollectionId(collectionId: string, page: number, perPage: number) {
    this.store.dispatch(CollectionsActions.loadPhotos({ collectionId, page, perPage }));
  }
}
