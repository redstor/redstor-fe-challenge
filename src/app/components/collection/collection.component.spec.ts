import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CollectionComponent } from './collection.component';
import { provideMockStore } from '@ngrx/store/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { of } from 'rxjs';
import { IPhoto, mockPhotos } from '@app/interfaces';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { CollectionListActions } from '@app/store/collections-list';

// Mock Store Data

describe('CollectionComponent', () => {
  let component: CollectionComponent;
  let fixture: ComponentFixture<CollectionComponent>;
  let mockStore: any;

  beforeEach(async () => {
    // Mock ActivatedRoute
    const activatedRouteMock = {
      snapshot: {
        params: { collectionId: '123' },
      },
    };

    await TestBed.configureTestingModule({
      providers: [
        provideMockStore({
          selectors: [
            { selector: 'selectPhotos', value: mockPhotos },
            { selector: 'selectIsLoading', value: false },
          ],
        }),
        { provide: ActivatedRoute, useValue: activatedRouteMock },
      ],
      declarations: [CollectionComponent],
      imports: [RouterTestingModule.withRoutes([]), MatProgressBarModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CollectionComponent);
    component = fixture.componentInstance;
    mockStore = TestBed.inject(Store);
    fixture.detectChanges();
  });

  it('should create the CollectionComponent', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch loadCollectionPhotos on ngOnInit', () => {
    spyOn(mockStore, 'dispatch');
    component.ngOnInit();
    expect(mockStore.dispatch).toHaveBeenCalledWith(CollectionListActions.loadCollectionPhotos({ collectionId: '123' }));
  });

  it('should correctly display photos', () => {
    component.photos$ = of(mockPhotos);
    fixture.detectChanges();

    const photoElements = fixture.nativeElement.querySelectorAll('.card');
    expect(photoElements.length).toBe(mockPhotos.length);
  });

  it('should show loading progress bar when isLoading$ is true', () => {
    const loading$ = of(true);
    component.isLoading$ = loading$;
    fixture.detectChanges();
    const progressBar = fixture.nativeElement.querySelector('mat-progress-bar');
    expect(progressBar).toBeTruthy();
  });

  it('should navigate to photo page when handleGotoPhoto is called', () => {
    const photo = mockPhotos[0];
    spyOn(component.router, 'navigate');
    component.handleGotoPhoto(photo);
    expect(component.router.navigate).toHaveBeenCalledWith(['collection', '123', 'photo', photo.id]);
  });

  it('should clean location string using getCleanLocation method', () => {
    const dirtyLocation = '"New York!";';
    const cleanedLocation = component.getCleanLocation(dirtyLocation);
    expect(cleanedLocation).toBe('New York');
  });

  it('should destroy observable on ngOnDestroy', () => {
    spyOn(component['destroy$'], 'next');
    spyOn(component['destroy$'], 'complete');
    component.ngOnDestroy();
    expect(component['destroy$'].next).toHaveBeenCalled();
    expect(component['destroy$'].complete).toHaveBeenCalled();
  });
});
