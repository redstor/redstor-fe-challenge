import { IPhoto } from '@app/interfaces';
import { UnsplashService } from '../unsplash.service';

describe('UnsplashService', () => {
  let service: UnsplashService;
  let mockApi: any;

  beforeEach(() => {
    mockApi = {
      collections: {
        list: jasmine.createSpy('list'),
        getPhotos: jasmine.createSpy('getPhotos'),
      },
      photos: {
        get: jasmine.createSpy('get'),
      },
    };

    service = new UnsplashService();
    service.api = mockApi;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('listCollections should return collections', (done) => {
    const mockResponse = { response: ['collection1', 'collection2'] };
    mockApi.collections.list.and.returnValue(Promise.resolve(mockResponse));

    service.listCollections(1, 2).subscribe((res: any) => {
      expect(res).toEqual(mockResponse.response);
      done();
    });
  });

  it('listCollectionPhotos should return collection photos', (done) => {
    const mockResponse = { response: { results: [{ id: '1' }], total: 1 } };
    mockApi.collections.getPhotos.and.returnValue(Promise.resolve(mockResponse));

    service.listCollectionPhotos('123').subscribe((res: any) => {
      expect(res).toEqual(mockResponse);
      done();
    });
  });

  it('getPhoto should return photo on success', (done) => {
    const mockPhoto: IPhoto = { id: '1', width: 100, height: 100 } as any;
    const mockResponse = { type: 'success', response: mockPhoto };
    mockApi.photos.get.and.returnValue(Promise.resolve(mockResponse));

    service.getPhoto('1').subscribe((res: any) => {
      expect(res).toEqual(mockPhoto);
      done();
    });
  });

  it('getPhoto should return null on API error', (done) => {
    const mockResponse = { type: 'error', errors: ['Not found'] };
    mockApi.photos.get.and.returnValue(Promise.resolve(mockResponse));

    service.getPhoto('999').subscribe((res: any) => {
      expect(res).toBeNull();
      done();
    });
  });

  it('getPhoto should return null if API call rejects', (done) => {
    mockApi.photos.get.and.returnValue(Promise.reject('Network error'));

    service.getPhoto('1').subscribe((res: any) => {
      expect(res).toBeNull();
      done();
    });
  });
});
