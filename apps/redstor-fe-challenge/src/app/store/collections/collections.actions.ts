// import { ICollection, IPhoto } from '@app/interfaces';
import { ICollection, IPhoto } from '../../interfaces';
import { createAction, props } from '@ngrx/store';

export namespace CollectionsActions {
  export const loadCollections = createAction('[Collections] Load Collections', props<{ page: number; perPage: number }>());
  export const loadCollectionsSuccess = createAction(
    '[Collections] Load Collections success',
    (collections: ICollection[], total: number) => ({
      collections,
      total
    })
  );
  export const loadCollectionsFailure = createAction('[Collections] Load Collections failure');

  export const loadPhotos = createAction('[Photos] Load Photos', props<{ collectionId: string; page: number; perPage: number }>());
  export const loadPhotosSuccess = createAction('[Photos] Load Photos success', (photos: IPhoto[], total: number) => ({
    photos,
    total
  }));
  export const loadPhotosFailure = createAction('[Photos] Load Photos failure');
}
