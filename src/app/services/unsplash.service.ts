import { Injectable } from '@angular/core';
import { createApi } from 'unsplash-js';
import { ApiResponse } from 'unsplash-js/dist/helpers/response';
import { catchError, from, map, Observable, of } from 'rxjs';
import { environment } from '@environments/environment';
import { IPhoto } from '@app/interfaces';

@Injectable({
  providedIn: 'root'
})
export class UnsplashService {
  api;

  constructor() {
    this.api = createApi({ accessKey: environment.unsplashAccessKey });
  }

listCollections(page = 1, perPage = 10) {
  return from(this.api.collections.list({ page, perPage })).pipe(
    map((res) => res.response)
  );
}




  listCollectionPhotos(id: string): Observable<
    ApiResponse<{
      results: IPhoto[];
      total: number;
    }>
  > {
    return from(this.api.collections.getPhotos({ collectionId: id }));
  }

 getPhoto(id: string): Observable<IPhoto | null> {
  return from(this.api.photos.get({ photoId: id })).pipe(
    map((response: any) => {
       console.log('API response for photoId', id, response)
      if (response.type === 'success' && response.response) {
        return response.response as IPhoto;
      }
      console.warn('Photo not found or API returned error:', response.errors);
      return null; 
    }),
    catchError(err => {
      console.error('Error fetching photo from API:', err);
      return of(null);
    })
  );
}


}
