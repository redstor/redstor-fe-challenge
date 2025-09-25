import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { CollectionComponent } from './collection.component';
import { UnsplashService } from '@app/services';
import { IPhoto } from '@app/interfaces';
import { of } from 'rxjs';
import { By } from '@angular/platform-browser';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { ApiResponse } from 'unsplash-js/dist/helpers/response';
import { MatToolbar } from '@angular/material/toolbar';

describe('CollectionComponent', () => {
  let component: CollectionComponent;
  let fixture: ComponentFixture<CollectionComponent>;
  let unsplashService: jasmine.SpyObj<UnsplashService>;
  let router: jasmine.SpyObj<Router>;

  const mockPhotos: IPhoto[] = [
    { id: '1', urls: { small: 'url1' }, alt_description: 'Photo 1', likes: 10 } as IPhoto,
    { id: '2', urls: { small: 'url2' }, alt_description: 'Photo 2', likes: 5 } as IPhoto,
  ];


const mockApiResponse: ApiResponse<{ results: IPhoto[]; total: number }> = {
  type: 'success',
  status: 200,
  response: {
    results: mockPhotos,
    total: mockPhotos.length
  },
  originalResponse: new Response(),
};

  beforeEach(async () => {
    const unsplashSpy = jasmine.createSpyObj('UnsplashService', ['listCollectionPhotos']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    const activatedRouteStub = { snapshot: { params: { collectionId: '123' } } };

    await TestBed.configureTestingModule({
      declarations: [CollectionComponent],
      imports: [MatCardModule, MatProgressBarModule,MatToolbar, MatIconModule],
      providers: [
        { provide: UnsplashService, useValue: unsplashSpy },
        { provide: Router, useValue: routerSpy },
        { provide: ActivatedRoute, useValue: activatedRouteStub }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CollectionComponent);
    component = fixture.componentInstance;
    unsplashService = TestBed.inject(UnsplashService) as jasmine.SpyObj<UnsplashService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should load photos and set loading correctly', () => {
   unsplashService.listCollectionPhotos.and.returnValue(of(mockApiResponse));

    
    fixture.detectChanges();

    expect(component.isLoading()).toBeFalse();
    expect(component.photos()).toEqual(mockPhotos);
  });

  it('should render photos in the template', () => {
   unsplashService.listCollectionPhotos.and.returnValue(of(mockApiResponse));

    fixture.detectChanges();

    const cards = fixture.debugElement.queryAll(By.css('.gallery-item'));
    expect(cards.length).toBe(mockPhotos.length);

    const firstImg = cards[0].query(By.css('img')).nativeElement as HTMLImageElement;
    expect(firstImg.src).toContain('url1');
    expect(firstImg.alt).toBe('Photo 1');
  });

  it('should navigate to photo on click', () => {
    unsplashService.listCollectionPhotos.and.returnValue(of(mockApiResponse));
    fixture.detectChanges();

    const card = fixture.debugElement.query(By.css('.gallery-item'));
    card.triggerEventHandler('click', null);

    expect(router.navigate).toHaveBeenCalledWith(['collection', '123', 'photo', '1']);
  });
});
