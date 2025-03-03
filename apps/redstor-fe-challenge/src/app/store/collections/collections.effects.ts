import { Injectable, inject } from '@angular/core';
import { UnsplashService } from '../../services';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { CollectionsActions } from './collections.actions';
import { map, switchMap } from 'rxjs';

@Injectable()
export class CollectionsEffects {
  private readonly actions$: Actions = inject(Actions);
  private readonly unsplash: UnsplashService = inject(UnsplashService);

  loadCollections$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CollectionsActions.loadCollections),
      switchMap(action =>
        this.unsplash
          .listCollections(action.page, action.perPage)
          .pipe(
            map(result =>
              result.type === 'success'
                ? CollectionsActions.loadCollectionsSuccess(result.response.results || [], result.response.total)
                : CollectionsActions.loadCollectionsFailure()
            )
          )
      )
    )
  );

  loadPhotos$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CollectionsActions.loadPhotos),
      switchMap(action =>
        this.unsplash
          .listCollectionPhotos(action.collectionId, action.page, action.perPage)
          .pipe(
            map(result =>
              result.type === 'success'
                ? CollectionsActions.loadPhotosSuccess(result.response.results || [], result.response.total)
                : CollectionsActions.loadPhotosFailure()
            )
          )
      )
    )
  );
}
