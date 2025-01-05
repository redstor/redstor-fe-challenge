import { Injectable } from "@angular/core";
import { UnsplashService } from "@app/services";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { mergeMap, map, catchError, of, switchMap } from "rxjs";
import { CollectionListActions } from "./collections-list.actions";


@Injectable()
export class CollectionPhotosEffects {
  constructor(
    private actions$: Actions,
    private unsplash: UnsplashService // Inject the service
  ) {}

  loadCollectionPhotos$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CollectionListActions.loadCollectionPhotos),
      switchMap(({ collectionId }) => {
        console.log('Action received: loadCollectionPhotos', collectionId);
        return this.unsplash.listCollectionPhotos(collectionId).pipe(
          map((response) => {
            console.log('API Response:', response); // Log the response from the service
            return CollectionListActions.loadCollectionPhotosSuccess({
              photos: response?.response?.results // Assuming the response is directly assignable
            });
          }),
          catchError((error) => {
            console.error('Error occurred:', error); // Log the error if one occurs
            return of(
              CollectionListActions.loadCollectionPhotosFailure({
                error: error.message || 'An error occurred while loading photos'
              })
            );
          })
        );
      })
    )
  );
}
