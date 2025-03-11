import { Injectable, Signal, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { ICollection } from '@app/interfaces';
import { CollectionsSelectors } from '@app/store';
import { CollectionsActions } from '@app/store';

@Injectable({ providedIn: 'root' })
export class CollectionsFacade {
  private readonly store: Store = inject(Store);

  readonly collections: Signal<ICollection[]> = this.store.selectSignal(CollectionsSelectors.selectCollections);
  readonly total: Signal<number> = this.store.selectSignal(CollectionsSelectors.selectTotal);

  loadCollections(pageIndex: number = 1, pagedAmount: number = 3) {
    this.store.dispatch(CollectionsActions.loadCollections({pageIndex, pagedAmount}) as any);
  }
}
