import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { HomeComponent } from './home.component';
import { CollectionsFacade } from '@app/store';
import { computed, signal } from '@angular/core';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let collectionsFacadeMock: Partial<CollectionsFacade>;

  beforeEach(async () => {
    collectionsFacadeMock = {
      collections: signal([]),
      total: signal(0),
      loadCollections: jest.fn()
    };

    await TestBed.configureTestingModule({
      providers: [
        provideMockStore(),
        { provide: CollectionsFacade, useValue: collectionsFacadeMock }
      ],
      imports: [HomeComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load collections on init', () => {
    expect(collectionsFacadeMock.loadCollections).toHaveBeenCalledWith(1, 3);
  });

  it('should load more collections when loadMoreCollections is called', () => {
    component.loadMoreCollections();
    expect(collectionsFacadeMock.loadCollections).toHaveBeenCalledWith(1, 3);
  });
});
