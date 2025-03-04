import { Injectable, inject } from '@angular/core';
import { UnsplashService } from '@app/services';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { CollectionsActions } from './collections.actions';
import { catchError, map, switchMap, of } from 'rxjs';

@Injectable()
export class CollectionsEffects {
  private readonly actions$: Actions = inject(Actions);
  private readonly unsplash: UnsplashService = inject(UnsplashService);

  loadCollections$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CollectionsActions.loadCollections),
      switchMap(() => {
        return this.unsplash.listCollections().pipe(
          map(result =>
            result.type === 'success'
              ? CollectionsActions.loadCollectionsSuccess(result.response.results || [] )
              : CollectionsActions.loadCollectionsFailure()
          ),
          catchError(error => of(CollectionsActions.loadCollectionsFailure()))
        );
      })
    )
  );

  loadCollectionsStart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CollectionsActions.loadCollections),
      map(() => CollectionsActions.loadCollectionsStart())
    )
  );
}
