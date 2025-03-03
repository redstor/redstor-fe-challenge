import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable, of } from 'rxjs';
import { CollectionsEffects } from '../collections.effects';
import { CollectionsActions } from '../collections.actions';
import { UnsplashService } from '../../../services/unsplash.service';
import { ApiResponse } from 'unsplash-js/dist/helpers/response';
import { ICollection, IPhoto } from '../../../interfaces';

const data = [
  {
    id: 1,
    title: 'Grounded',
    published_at: new Date('2025-02-27T16:09:36Z'),
    cover_photo: {
      id: 'U9GZKDRyJp4',
      width: 2832,
      height: 4240,
      color: '#c0a68c',
      description: 'Water Colours',
      alt_description: 'a group of seaweed floating on top of a sandy beach',
      alternative_slugs: [],
      urls: {
        raw: '',
        full: '',
        regular: '',
        small: '',
        thumb: '',
        small_s3: ''
      },
      links: {
        self: '',
        html: '',
        download: '',
        download_location: ''
      },
      user: {
        id: 'opxTjfm4Yyo',
        username: 'summertime_studio',
        name: 'Summer Time',
        first_name: 'Summer Time',
        last_name: '',
        profile_image: {
          large: '',
          medium: '',
          small: ''
        },
        portfolio_url: '',
        location: ''
      },
      likes: 34,
      views: 19
    },
    total_photos: 57
  }
] as unknown as ICollection[];
const results: ICollection[] = data;
const total = 0;
const mockCollection = {
  status: 200,
  type: 'success',
  response: {
    results,
    total
  }
} as unknown as ApiResponse<{
  results: ICollection[];
  total: number;
}>;

const mockFaileCollection = {
  status: 400,
  type: 'faile',
  response: {
    results: [],
    total: 0
  }
} as unknown as ApiResponse<{
  results: ICollection[];
  total: number;
}>;

const mockPhotoData = {
  status: 200,
  type: 'success',
  response: {
    results,
    total
  }
} as unknown as ApiResponse<{
  results: IPhoto[];
  total: number;
}>;

const mockFailedPhotoData = {
  status: 400,
  type: 'fail',
  response: {
    results: [],
    total: 0
  }
} as unknown as ApiResponse<{
  results: IPhoto[];
  total: number;
}>;

describe('CollectionsEffects', () => {
  let actions$: Observable<any>;
  let effects: CollectionsEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CollectionsEffects,
        provideMockActions(() => actions$),
        {
          provide: UnsplashService,
          useValue: {
            listCollections: (page: number, perPage: number) => (perPage === 10 ? of(mockCollection) : of(mockFaileCollection)),
            listCollectionPhotos: (collectionId: string, page: number, perPage: number) =>
              perPage === 10 ? of(mockPhotoData) : of(mockFailedPhotoData)
          }
        }
      ]
    });

    effects = TestBed.inject(CollectionsEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('loadCollections$', () => {
    it('loadCollections$ should return [Collections] Load Collections success', async () => {
      const expectedAction = CollectionsActions.loadCollectionsSuccess(
        mockCollection.response?.results as ICollection[],
        mockCollection.response?.total as number
      );

      actions$ = of(CollectionsActions.loadCollections({ page: 1, perPage: 10 }));

      effects.loadCollections$.subscribe(result => {
        expect(result).toEqual(expectedAction);
      });
    });

    it('loadCollections$ should return [Collections] Load Collections failure', async () => {
      const expectedAction = CollectionsActions.loadCollectionsFailure();

      actions$ = of(CollectionsActions.loadCollections({ page: 1, perPage: 20 }));

      effects.loadCollections$.subscribe(result => {
        expect(result).toEqual(expectedAction);
      });
    });
  });

  describe('loadPhotos$', () => {
    it('loadPhotos$ should return [Photos] Load Photos success', async () => {
      const expectedAction = CollectionsActions.loadPhotosSuccess(
        mockPhotoData.response?.results as IPhoto[],
        mockPhotoData.response?.total as number
      );

      actions$ = of(CollectionsActions.loadPhotos({ collectionId: '12345', page: 1, perPage: 10 }));

      effects.loadPhotos$.subscribe(result => {
        expect(result).toEqual(expectedAction);
      });
    });

    it('loadPhotos$ should return [Photos] Load Photos failure', async () => {
      const expectedAction = CollectionsActions.loadPhotosFailure();

      actions$ = of(CollectionsActions.loadPhotos({ collectionId: '12345', page: 1, perPage: 20 }));

      effects.loadPhotos$.subscribe(result => {
        expect(result).toEqual(expectedAction);
      });
    });
  });
});
