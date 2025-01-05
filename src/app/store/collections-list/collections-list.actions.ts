import { createAction, props } from '@ngrx/store';


export namespace CollectionListActions {
  export const loadCollectionPhotos = createAction(
    '[Collection Photos] Load Collection Photos',
    props<{ collectionId: string }>()  // we need the collection ID to fetch photos
  );
  
  export const loadCollectionPhotosSuccess = createAction(
    '[Collection Photos] Load Collection Photos Success',
    props<{ photos: any }>()  // we expect an array of photos
  );
  
  export const loadCollectionPhotosFailure = createAction(
    '[Collection Photos] Load Collection Photos Failure',
    props<{ error: string }>()  // error message
  );
}
