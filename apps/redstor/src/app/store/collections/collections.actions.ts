import { createAction, props } from '@ngrx/store';
import { ICollection } from '@app/interfaces';

export namespace CollectionsActions {
  export const loadCollections = createAction(
    '[Collections] Load Collections',
    props<{ pageIndex: number; pagedAmount: number }>()
    );
  export const loadCollectionsSuccess = createAction(
    '[Collections] Load Collections success',
    props<{ collections: ICollection[]; total: number }>()
  );
  export const loadCollectionsFailure = createAction('[Collections] Load Collections failure');
}
