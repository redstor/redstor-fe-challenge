import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollectionComponent } from './collection.component';
import { provideMockStore } from '@ngrx/store/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { BreadcrumbsComponent } from '../../shared/breadcrumbs/breadcrumbs.component';
import { TranslateModule } from '@ngx-translate/core';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { CollectionsFacade } from '../../store';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { signal } from '@angular/core';
import { of } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { IPhoto } from '../../interfaces/photo.interface';
import { PageEvent } from '@angular/material/paginator';
import { By } from '@angular/platform-browser';
import { GalleryComponent } from '../../shared/gallery/gallery.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

const photo = [
  {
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
  }
] as unknown as IPhoto[];

describe('CollectionComponent', () => {
  let component: CollectionComponent;
  let fixture: ComponentFixture<CollectionComponent>;

  const spyCollectionsFacade = {
    loadPhotosByCollectionId: (collectionId: string, page: number, perPage: number) => {},
    photos$: signal(photo),
    total$: signal(1),
    isLoading$: {
      pipe: () => of(false)
    }
  };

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
        { provide: CollectionsFacade, useValue: spyCollectionsFacade },
        { provide: ActivatedRoute, useValue: spyActivatedRoute }
      ],
      declarations: [CollectionComponent],
      imports: [
        BrowserAnimationsModule,
        GalleryComponent,
        BreadcrumbsComponent,
        TranslateModule.forRoot({}),
        RouterTestingModule.withRoutes([]),
        MatProgressBarModule,
        StoreModule.forRoot({}),
        EffectsModule.forRoot({})
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CollectionComponent);
    component = fixture.componentInstance;
    component.menuItem = [
      { id: 1, title: 'Collections', path: '/' },
      { id: 2, title: 'Collection', path: '' }
    ];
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

  it('should display gallery', () => {
    component.isLoading.set(false);
    fixture.detectChanges();

    const ele: HTMLElement = fixture.nativeElement;
    const gallery = ele.querySelector('app-gallery');

    expect(gallery).toBeTruthy();
  });

  it('should trigger event onNavigateEvent', () => {
    spyOn(component, 'onNavigateEvent').and.callThrough();
    spyOn(spyCollectionsFacade, 'loadPhotosByCollectionId').and.callThrough();
    component.collectionId = '1234';
    const pageEvent: PageEvent = {
      pageIndex: 1,
      pageSize: 20,
      previousPageIndex: 0,
      length: 500
    };

    const gallery = fixture.debugElement.query(By.css('app-gallery'));

    gallery.triggerEventHandler('navigateEvent', pageEvent);
    expect(component.onNavigateEvent).toHaveBeenCalledWith(pageEvent);
    expect(spyCollectionsFacade.loadPhotosByCollectionId).toHaveBeenCalledWith(
      component.collectionId,
      pageEvent.pageIndex + 1,
      pageEvent.pageSize
    );
  });
});
