import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { UnsplashService } from '../unsplash.service';
import { take } from 'rxjs';
import { ApiResponse } from 'unsplash-js/dist/helpers/response';
import { ICollection, IPhoto } from '../../interfaces';

describe('UnsplashService', () => {
  let service: UnsplashService;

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
  const mockResults = {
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

  const func_Collections = (): Promise<
    ApiResponse<{
      results: ICollection[];
      total: number;
    }>
  > => {
    return new Promise((res, rej) => {
      res(mockResults);
    });
  };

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
  const func_Photos = (): Promise<
    ApiResponse<{
      results: IPhoto[];
      total: number;
    }>
  > => {
    return new Promise((res, rej) => {
      res(mockPhotoData);
    });
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(UnsplashService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should be able to list collections', fakeAsync(() => {
    spyOn(service.api.collections, 'list').and.callFake(func_Collections);

    const subscription = service
      .listCollections(1, 10)
      .pipe(take(1))
      .subscribe(res => {
        expect(res).toEqual(mockResults);
        expect(res.status).toEqual(200);
        expect(res.response?.results.length).toEqual(1);
      });

    tick();
    expect(service.api.collections.list).toHaveBeenCalledWith({ page: 1, perPage: 10 });
    subscription.unsubscribe();
  }));

  it('should be able to list collection photos', fakeAsync(() => {
    spyOn(service.api.collections, 'getPhotos').and.callFake(func_Photos);

    const subscription = service
      .listCollectionPhotos('xpto', 3, 20)
      .pipe(take(1))
      .subscribe(res => {
        expect(res).toEqual(mockPhotoData);
        expect(res.status).toEqual(200);
        expect(res.response?.results.length).toEqual(1);
      });

    tick();
    expect(service.api.collections.getPhotos).toHaveBeenCalledWith({ collectionId: 'xpto', page: 3, perPage: 20 });
    subscription.unsubscribe();
  }));
});
