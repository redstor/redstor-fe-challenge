import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GalleryComponent } from './gallery.component';
import { MatCardModule } from '@angular/material/card';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorIntl, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { PaginatorService } from '../../services/paginator.service';
import { RouterTestingModule } from '@angular/router/testing';
import { ICollection } from '../../interfaces/collection.interface';
import { signal } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { IPhoto } from '../../interfaces';
import { By } from '@angular/platform-browser';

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
const collections: ICollection[] = data;
const photos: IPhoto[] = photo;

describe('GalleryComponent', () => {
  let component: GalleryComponent;
  let fixture: ComponentFixture<GalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [],
      imports: [BrowserAnimationsModule, RouterTestingModule, MatCardModule, MatIconModule, MatPaginatorModule, TranslateModule.forRoot()],
      providers: [{ provide: MatPaginatorIntl, useClass: PaginatorService }]
    }).compileComponents();

    fixture = TestBed.createComponent(GalleryComponent);
    component = fixture.componentInstance;
    component.itemList = collections;
    component.isPhotoMode = false;
    component.totalRecords = signal(1);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('it should render a collection card', () => {
    const ele: HTMLElement = fixture.nativeElement;
    const p = ele.querySelector('p');

    expect(p?.hasAttribute('class')).toBe(true);
    expect(p?.textContent).toBe(collections[0].title);
  });

  it('should have paginator', () => {
    const ele: HTMLElement = fixture.nativeElement;
    const paginator = ele.querySelector('mat-paginator');

    expect(paginator).toBeTruthy();
  });

  it('should have photo', () => {
    component.itemList = photos;
    component.isPhotoMode = true;
    component.totalRecords = signal(1);
    fixture.detectChanges();

    const ele: HTMLElement = fixture.nativeElement;
    const p = ele.querySelector('p');

    expect(p?.textContent?.trim()).toBe('favorite 34 views');
  });

  it('should not have paginator', () => {
    component.itemList = [];
    component.isPhotoMode = false;
    component.totalRecords = signal(0);
    fixture.detectChanges();

    const ele: HTMLElement = fixture.nativeElement;
    const paginator = ele.querySelector('mat-paginator');

    expect(paginator).not.toBeTruthy();
  });

  it('should call handleGotoPhoto', () => {
    spyOn(component, 'handleGotoPhoto').and.callThrough();
    component.itemList = photos;
    component.isPhotoMode = true;
    component.totalRecords = signal(1);
    fixture.detectChanges();

    const matCard = fixture.debugElement.query(By.css('mat-card'));

    matCard.triggerEventHandler('click', photos[0]);

    expect(component.handleGotoPhoto).toHaveBeenCalledWith(photos[0]);
  });

  it('should trigger next page event', () => {
    spyOn(component, 'onPageEvent').and.callThrough();
    spyOn(component.navigateEvent, 'emit').and.callThrough();
    const pageEvent: PageEvent = {
      pageIndex: 1,
      pageSize: 20,
      previousPageIndex: 0,
      length: 500
    };
    component.itemList = photos;
    component.isPhotoMode = true;
    component.totalRecords = signal(500);
    fixture.detectChanges();

    const paginator = fixture.debugElement.query(By.css('mat-paginator'));
    paginator.triggerEventHandler('page', pageEvent);

    expect(component.onPageEvent).toHaveBeenCalledWith(pageEvent);
    expect(component.navigateEvent.emit).toHaveBeenCalledWith(pageEvent);
  });
});
