import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HomeComponent } from './home.component';
import { UnsplashService } from '@app/services';
import { Observable, of, throwError } from 'rxjs';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { By } from '@angular/platform-browser';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let unsplashService: jasmine.SpyObj<UnsplashService>;

  const mockCollections = [
    { id: '1', title: 'Collection 1', cover_photo: { urls: { small: 'url1' }, description: 'desc1' } },
    { id: '2', title: 'Collection 2', cover_photo: { urls: { small: 'url2' }, description: 'desc2' } }
  ];

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('UnsplashService', ['listCollections']);

    await TestBed.configureTestingModule({
      imports: [HomeComponent, MatProgressBarModule, MatCardModule],
      providers: [{ provide: UnsplashService, useValue: spy }]
    }).compileComponents();

    unsplashService = TestBed.inject(UnsplashService) as jasmine.SpyObj<UnsplashService>;
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load collections on init', fakeAsync(() => {
    unsplashService.listCollections.and.returnValue(of({ results: mockCollections, total: 2 }));

    fixture.detectChanges();
    tick();

    expect(component.collections.length).toBe(2);
    expect(component.isLoading).toBeFalse();

    fixture.detectChanges();
    const cards = fixture.debugElement.queryAll(By.css('mat-card'));
    expect(cards.length).toBe(2);
    expect(cards[0].nativeElement.textContent).toContain('Collection 1');
  }));

  it('should show loader while loading', fakeAsync(() => {
    let loadTrigger: any;
    unsplashService.listCollections.and.returnValue(new Observable(observer => {
      loadTrigger = observer;
    }));

    fixture.detectChanges();
    fixture.detectChanges();

    let progress = fixture.debugElement.query(By.css('mat-progress-bar'));
    expect(progress).toBeTruthy();

    loadTrigger.next({ results: [], total: 0 });
    loadTrigger.complete();
    tick();
    fixture.detectChanges();

    progress = fixture.debugElement.query(By.css('mat-progress-bar'));
    expect(progress).toBeNull();
  }));

  it('should handle loadMore and append collections', fakeAsync(() => {
    unsplashService.listCollections.and.returnValues(
      of({ results: [mockCollections[0]], total: 2 }),
      of({ results: [mockCollections[1]], total: 2 })
    );

    fixture.detectChanges();
    tick();

    expect(component.collections.length).toBe(1);

    component.loadMore();
    tick();
    fixture.detectChanges();

    expect(component.collections.length).toBe(2);
  }));

  it('should handle API errors gracefully', fakeAsync(() => {
    unsplashService.listCollections.and.returnValue(throwError(() => new Error('API Error')));

    fixture.detectChanges();
    tick();

    expect(component.isLoading).toBeFalse();
    expect(component.collections.length).toBe(0);
  }));
});
