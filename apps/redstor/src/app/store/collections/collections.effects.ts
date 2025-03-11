import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, switchMap, catchError, of } from 'rxjs';
import { UnsplashService } from '@app/services';
import { CollectionsActions } from '@app/store';

@Injectable()
export class CollectionsEffects {
  constructor(private actions$: Actions, private unsplash: UnsplashService) {}

  loadCollections$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CollectionsActions.loadCollections),
      switchMap(({ pageIndex, pagedAmount }) =>
        this.unsplash.listCollections(pageIndex, pagedAmount).pipe(
          map(result =>
            result.type === 'success'
              ? CollectionsActions.loadCollectionsSuccess({
                collections: result.response.results || [],
                total: result.response.total
              })
              : CollectionsActions.loadCollectionsFailure()
          ),
          catchError(() => of(CollectionsActions.loadCollectionsFailure()))
        )
      )
    )
  );
}
