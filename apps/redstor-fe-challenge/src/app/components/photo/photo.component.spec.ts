import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhotoComponent } from './photo.component';
import { provideMockStore } from '@ngrx/store/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { TranslateModule } from '@ngx-translate/core';
import { BreadcrumbsComponent } from '../../shared/breadcrumbs/breadcrumbs.component';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { UnsplashService } from '../../services/unsplash.service';
import { of } from 'rxjs';
import { ApiResponse } from 'unsplash-js/dist/helpers/response';
import { Full } from 'unsplash-js/dist/methods/users/types';
import { IPhoto } from '../../interfaces/photo.interface';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

const photoData = {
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
} as unknown as IPhoto;
const photo = {
  response: photoData
} as unknown as ApiResponse<Full>;

describe('PhotoComponent', () => {
  let component: PhotoComponent;
  let fixture: ComponentFixture<PhotoComponent>;

  const spyUnsplashService = jasmine.createSpyObj('UnsplashService', ['getPhoto']);

  const spyActivatedRoute = {
    snapshot: {
      params: {
        photoId: '1234'
      }
    }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideMockStore(),
        { provide: UnsplashService, useValue: spyUnsplashService },
        { provide: ActivatedRoute, useValue: spyActivatedRoute }
      ],
      declarations: [PhotoComponent],
      imports: [
        TranslateModule.forRoot(),
        MatProgressBarModule,
        MatCardModule,
        MatIconModule,
        BreadcrumbsComponent,
        RouterTestingModule.withRoutes([])
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PhotoComponent);
    component = fixture.componentInstance;
    component.menuItem = [
      { id: 1, title: 'Collections', path: '/' },
      { id: 2, title: 'Collection', path: '' },
      { id: 2, title: 'Photo', path: '' }
    ];

    spyUnsplashService.getPhoto.and.returnValue(of(photo));

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have breadcrumbs', () => {
    const ele: HTMLElement = fixture.nativeElement;
    const breadcrumbs = ele.querySelector('app-breadcrumbs');

    expect(breadcrumbs).toBeTruthy();
  });

  it('should have a photo', () => {
    component.isLoading.set(false);
    fixture.detectChanges();

    const ele: HTMLElement = fixture.nativeElement;
    const matCard = ele.querySelector('mat-card');

    expect(matCard).toBeTruthy();
  });
});
