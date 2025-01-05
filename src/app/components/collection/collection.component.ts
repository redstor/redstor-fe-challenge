import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { IPhoto } from '@app/interfaces';
import { UnsplashService } from '@app/services';
import { Store } from '@ngrx/store';
import { CollectionListActions, CollectionsPhotoSelectors } from '@app/store/collections-list';
import selectPhotos = CollectionsPhotoSelectors.selectPhotos

@Component({
  selector: 'app-collection',
  templateUrl: './collection.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./collection.component.scss'],
})
export class CollectionComponent implements OnInit, OnDestroy  {
  collectionId: any
  photos$: Observable<IPhoto[]> = this.store.select(CollectionsPhotoSelectors.selectPhotos);
  isLoading$: Observable<boolean> = this.store.select(CollectionsPhotoSelectors.selectIsLoading);
  private destroy$ = new Subject<void>();
  constructor(
    private store: Store<any>,
    private router: Router,
    private activatedRoute: ActivatedRoute)
    {

    this.collectionId = this.activatedRoute.snapshot.params['collectionId'];
  }

  ngOnInit(): void {
    this.store.dispatch(CollectionListActions.loadCollectionPhotos({collectionId: this.collectionId}))
  }

  handleGotoPhoto(photo: IPhoto) {
    return this.router.navigate(['collection', this.collectionId, 'photo', photo.id]);
  }

  handleViewDetails(content: any) {

  }


  getCleanLocation(location: any): any {
    return location?.replace(/['"]+/g, '') ?.replace(/[^A-Za-z0-9\s]/g, '')  || '';
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
