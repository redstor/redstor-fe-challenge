import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { TranslateService } from '@ngx-translate/core';
import { TranslatePipe } from '@ngx-translate/core';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { CommonModule } from '@angular/common';
import { of } from 'rxjs';
import { CollectionsActions, CollectionsSelectors } from '@app/store';
import { Store } from '@ngrx/store';
import { mockCollections } from '@app/interfaces';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let mockStore: MockStore;
  let translateService: TranslateService;

  const initialState = {
    collections: [],
    totalPages: 1,
  };

  class MockTranslateService {
    setDefaultLang(lang: string) {}
    use(lang: string) {}
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        MatCardModule,
        MatPaginatorModule,
        MatProgressBarModule,
        TranslatePipe,
      ],
      providers: [
        provideMockStore({ initialState }),
        { provide: TranslateService, useClass: MockTranslateService },
      ],
      declarations: [HomeComponent],
    }).compileComponents();

    mockStore = TestBed.inject(MockStore);
    translateService = TestBed.inject(TranslateService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the HomeComponent', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize collections and loading state on ngOnInit', () => {
    const mockTotalPages = 2;
    mockStore.overrideSelector(CollectionsSelectors.selectCollections, mockCollections);
    mockStore.overrideSelector(CollectionsSelectors.selectTotalPages, mockTotalPages);
    component.ngOnInit();
    expect(component.collections).toEqual(mockCollections);
    expect(component.isLoading).toBe(false);
    expect(component.pageSize).toBe(mockTotalPages);
  });

  it('should call translate.use when switching languages', () => {
    const lang = { value: 'zu' };
    const useSpy = spyOn(translateService, 'use');
    component.switchLang(lang);
    expect(useSpy).toHaveBeenCalledWith(lang.value);
  });

  it('should track collection by id', () => {
    const result = component.trackById(0, mockCollections[0].id);
    expect(result).toBe(mockCollections[0].id);
  });

  it('should load more collections when showMoreCard is triggered', () => {
    const pageEvent = { pageIndex: 1, pageSize: 10, length: 100 };
    const loadCollectionsSpy = spyOn(component.collectionFacade, 'loadCollections');
    component.showMoreCard(pageEvent);
    expect(loadCollectionsSpy).toHaveBeenCalledWith(pageEvent.pageIndex + 1, component.pageSize);
  });

  it('should display progress bar when loading', () => {
    component.isLoading = true;
    fixture.detectChanges();
    const progressBar = fixture.nativeElement.querySelector('mat-progress-bar');
    expect(progressBar).toBeTruthy();
    component.isLoading = false;
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('mat-progress-bar')).toBeNull();
  });
});
