import { Injectable, inject } from '@angular/core';
import { UnsplashService } from '@app/services';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { CollectionsActions } from './collections.actions';
import { catchError, map, of, switchMap, tap } from 'rxjs';

@Injectable()
export class CollectionsEffects {
  private readonly actions$: Actions = inject(Actions);
  private readonly unsplash: UnsplashService = inject(UnsplashService);

  loadCollections$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CollectionsActions.loadCollections),
      switchMap(() =>
        this.unsplash.listCollections().pipe(
          tap((result) => console.log('Unsplash API Result:', result)), // Log the result
          map((result) =>
            result.type === 'success'
              ? CollectionsActions.loadCollectionsSuccess({
                collections: result.response.results,
                totalPages: result.response.total
              })
              : CollectionsActions.loadCollectionsFailure(result)
          ),
          catchError((err) =>
            of(CollectionsActions.loadCollectionsFailure( err))
          )
        )
      )
    )
  );
}
