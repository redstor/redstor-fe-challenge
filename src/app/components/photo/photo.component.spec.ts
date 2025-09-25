import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of, skip, throwError } from 'rxjs';
import { PhotoComponent } from './photo.component';
import { UnsplashService } from '@app/services';
import { IPhoto } from '@app/interfaces';
import { MatToolbarModule } from '@angular/material/toolbar';

describe('PhotoComponent', () => {
  let component: PhotoComponent;
  let fixture: ComponentFixture<PhotoComponent>;
  let unsplashServiceSpy: jasmine.SpyObj<UnsplashService>;
  let routerSpy: jasmine.SpyObj<Router>;

  const mockIPhoto: IPhoto = {
    id: '123',
    width: 1920,
    height: 1080,
    color: '#ffffff',
    description: 'Sample photo',
    alt_description: 'Alt text',
    urls: {
      raw: 'raw-url',
      full: 'full-url',
      regular: 'regular-url',
      small: 'small-url',
      thumb: 'thumb-url',
      small_s3: 'small-s3-url'
    },
    links: {
      self: 'self-link',
      html: 'html-link',
      download: 'download-link',
      download_location: 'download-location'
    },
    user: {
      id: 'u1',
      username: 'johndoe',
      name: 'John Doe',
      first_name: 'John',
      last_name: 'Doe',
      profile_image: {
        large: 'large-url',
        medium: 'medium-url',
        small: 'small-url'
      },
      portfolio_url: 'portfolio-url',
      location: 'NYC'
    },
    likes: 42,
    views: 999
  };

 beforeEach(async () => {
  unsplashServiceSpy = jasmine.createSpyObj('UnsplashService', ['getPhoto']);
  routerSpy = jasmine.createSpyObj('Router', ['navigate']);
  routerSpy.navigate.and.returnValue(Promise.resolve(true)); 

  await TestBed.configureTestingModule({
    declarations: [PhotoComponent],
    imports: [MatToolbarModule],
    providers: [
      { provide: UnsplashService, useValue: unsplashServiceSpy },
      { provide: Router, useValue: routerSpy }, 
      {
        provide: ActivatedRoute,
        useValue: {
          paramMap: of({ get: (key: string) => (key === 'photoId' ? '123' : null) }),
          snapshot: { paramMap: { get: () => '456' } }
        }
      }
    ]
  }).compileComponents();

  fixture = TestBed.createComponent(PhotoComponent);
  component = fixture.componentInstance;
});


  it('should handle API error gracefully', (done) => {
  unsplashServiceSpy.getPhoto.and.returnValue(throwError(() => new Error('API failure')));

  component.ngOnInit();

  component.photo$
    .pipe(skip(1))
    .subscribe(photo => {
      expect(photo).toBeNull(); 
      done(); 
    });
});

  it('should set isLoading$ correctly', (done) => {
    unsplashServiceSpy.getPhoto.and.returnValue(of(mockIPhoto));

    component.ngOnInit();

    let states: boolean[] = [];
    component.isLoading$.subscribe(state => {
      states.push(state);
      if (states.length === 2) {
        expect(states).toEqual([true, false]); // starts loading then finishes
        done();
      }
    });
  });

  it('should navigate to collection on handleGotoCollection', () => {
    component.handleGotoCollection();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['collection', '456']);
  });
});
