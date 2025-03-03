import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponent } from './home.component';
import { provideMockStore } from '@ngrx/store/testing';
import { StoreModule, StoreRootModule } from '@ngrx/store';
import { BreadcrumbsComponent } from '../../shared/breadcrumbs/breadcrumbs.component';
import { EffectsModule } from '@ngrx/effects';
import { RouterTestingModule } from '@angular/router/testing';
import { TranslateModule } from '@ngx-translate/core';
import { CollectionsFacade } from '../../store/collections/collections.facade';
import { of } from 'rxjs';
import { signal } from '@angular/core';
import { ICollection } from '../../interfaces/collection.interface';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { By } from '@angular/platform-browser';
import { PageEvent } from '@angular/material/paginator';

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

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  const spyCollectionsFacade = {
    loadCollections: (page: number, perPage: number) => {},
    collections$: signal(data),
    total$: signal(1),
    isLoading$: {
      pipe: () => of(false)
    }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideMockStore(), { provide: CollectionsFacade, useValue: spyCollectionsFacade }],
      declarations: [],
      imports: [
        BrowserAnimationsModule,
        StoreRootModule,
        TranslateModule.forRoot(),
        BreadcrumbsComponent,
        StoreModule.forRoot({}),
        EffectsModule.forRoot({}),
        RouterTestingModule
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    component.menuItem = [{ id: 1, title: 'Collections', path: '' }];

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
    spyOn(spyCollectionsFacade, 'loadCollections').and.callThrough();
    const pageEvent: PageEvent = {
      pageIndex: 1,
      pageSize: 20,
      previousPageIndex: 0,
      length: 500
    };

    const gallery = fixture.debugElement.query(By.css('app-gallery'));

    gallery.triggerEventHandler('navigateEvent', pageEvent);
    expect(component.onNavigateEvent).toHaveBeenCalledWith(pageEvent);
    expect(spyCollectionsFacade.loadCollections).toHaveBeenCalledWith(pageEvent.pageIndex + 1, pageEvent.pageSize);
  });
});
