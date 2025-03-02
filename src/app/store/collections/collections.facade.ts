import { Injectable, Signal, inject } from '@angular/core';
import { ICollection } from '@app/interfaces';
import { Store } from '@ngrx/store';
import { CollectionsSelectors } from '@app/store';
import { CollectionsActions } from '@app/store';

@Injectable({ providedIn: 'root' })
export class CollectionsFacade {
  private readonly store: Store = inject(Store);

  readonly collections$: Signal<ICollection[]> = this.store.selectSignal(CollectionsSelectors.selectCollections);

  loadCollections() {
    this.store.dispatch(CollectionsActions.loadCollections());
  }
}
