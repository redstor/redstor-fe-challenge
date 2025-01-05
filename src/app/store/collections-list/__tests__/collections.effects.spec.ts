import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable } from 'rxjs';
import { CollectionPhotosEffects } from '../collections-list.effects';


describe('CollectionsEffects', () => {
  let actions$: Observable<any>;
  let effects: CollectionPhotosEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CollectionPhotosEffects, provideMockActions(() => actions$)],
    });

    effects = TestBed.inject(CollectionPhotosEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
