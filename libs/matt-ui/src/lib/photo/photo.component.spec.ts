import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhotoComponent } from './photo.component';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { UnsplashService } from '@app/services';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

describe('PhotoComponent', () => {
  let component: PhotoComponent;
  let fixture: ComponentFixture<PhotoComponent>;
  let unsplashServiceMock: Partial<UnsplashService>;
  let activatedRouteMock: Partial<ActivatedRoute>;

  beforeEach(async () => {
    activatedRouteMock = {
      snapshot: {
        params: { photoId: '123' }
      }
    } as any;

    unsplashServiceMock = {
      getPhoto: jest.fn().mockReturnValue(of({
        response: {
          id: '123',
          title: 'test image',
          url: 'foobar',
          description: 'an image',
          user: { name: 'john smith', profile_image: { medium: 'avatar of user' } }
        }
      }))
    };

    await TestBed.configureTestingModule({
      providers: [
        { provide: ActivatedRoute, useValue: activatedRouteMock }, // ✅ Fixed mock
        { provide: UnsplashService, useValue: unsplashServiceMock }
      ],
      imports: [PhotoComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PhotoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should load photo details on init', () => {
    expect(unsplashServiceMock.getPhoto).toHaveBeenCalledWith('123');
    expect(component.photo().id).toBe('123');
    expect(component.isLoading()).toBe(false);
  });
});
