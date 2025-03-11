import { TestBed } from '@angular/core/testing';
import { UnsplashService } from '@app/services';


describe('UnsplashService', () => {
  let service: UnsplashService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UnsplashService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should be able to list collections', async () => {
    const collectionsResponse = await service.listCollections(1, 10).toPromise();
    expect(collectionsResponse.response?.total).toBeGreaterThan(0);
  });

  it('should be able to list collection photos', async () => {});
});
