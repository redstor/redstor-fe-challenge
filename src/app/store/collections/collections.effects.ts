import { Injectable, inject } from '@angular/core';
import { UnsplashService } from '@app/services';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { CollectionsActions } from './collections.actions';
import { map, switchMap } from 'rxjs';

@Injectable()
export class CollectionsEffects {
  private readonly actions$ = inject(Actions);
  private readonly unsplash = inject(UnsplashService);

 loadCollections$ = createEffect(() =>
  this.actions$.pipe(
    ofType(CollectionsActions.loadCollections),
    switchMap(() =>
      this.unsplash.listCollections().pipe(
        map(result =>
          CollectionsActions.loadCollectionsSuccess(result?.results || [])
        ),
      )
    )
  )
);

}
