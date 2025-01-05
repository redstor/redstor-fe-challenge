import { Component, OnInit, inject, ChangeDetectionStrategy, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { ICollection } from '@app/interfaces';
import { UnsplashService } from '@app/services';
import { CommonModule } from '@angular/common';
import { MatCard, MatCardContent, MatCardImage } from '@angular/material/card';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

import { MatProgressBar } from '@angular/material/progress-bar';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { CollectionsFacade } from '@app/store';
import { CollectionsActions, CollectionsSelectors } from '@app/store';
import { forkJoin, Subject, takeUntil } from 'rxjs';
import selectCollections = CollectionsSelectors.selectCollections;
import selectTotalPages = CollectionsSelectors.selectTotalPages
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
 // changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, RouterModule, MatCard, MatProgressBar, MatCardContent, MatCardImage, MatPaginatorModule, TranslatePipe]
})
export class HomeComponent implements OnInit, OnDestroy {

  readonly unsplashService: UnsplashService = inject(UnsplashService);
  collections: ICollection[] = [];
  isLoading: boolean = false;
  destroy$ = new Subject<void>();

  // Pagination
  currentPage: number = 1;

  pageSize: any;
  numberOfPages: any
  pageCounter = 1;


  constructor(private store: Store<any>, private cdRef: ChangeDetectorRef,
              private translate: TranslateService,
              public collectionFacade: CollectionsFacade) {
    this.translate.setDefaultLang('en');
   this.store.dispatch(CollectionsActions.loadCollections({}));
   //this.collectionFacade.loadCollections(1,1)

   //this.store.dispatch(CollectionsActions.loadCollections({ page: 2, pageIndex: 3 }));



  }

  ngOnInit(): void {
    this.displayCards()
  }


  displayCards(){
  // Dispatch loadCollections action when the component initializes
  this.isLoading = true;

  // const collections$ = this.store.select(selectCollections)
  // const totalPage$ = this.store.select(selectTotalPages)

  // forkJoin([collections$, totalPage$])
  // .pipe(takeUntil(this.destroy$))
  // .subscribe(([collections, totalPages]) => {
  //   console.log('Collections:', collections);
  //   console.log('Total Pages:', totalPages);

  //   this.collections = collections
  //   this.pageSize = totalPages
  //   this.isLoading = false;
  //   this.cdRef.detectChanges();
  // })

  // Subscribe to the store to get the latest collections and handle the loading state
  this.store
    .select(selectCollections)
    .pipe(takeUntil(this.destroy$))
    .subscribe((collections) => {
      console.log(collections)
      this.collections = collections || [];

      //Using the pageSize as lengthOfCollection cause the api is returning TotalOf = 1498 but only allows only 10 items to be showing or streamed
      //this.pageSize = collections?.length
      
      this.isLoading = false;
      //this.pageSize = collections.
     // this.cdRef.detectChanges()
     // this.cdRef.markForCheck();
    });

  this.store.select(selectTotalPages).subscribe((totalPages)=>{

    
    this.pageSize =  totalPages
  })
  }

  ngOnDestroy(): void {
    // Ensure to clean up any remaining subscriptions
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Function to load next page
  loadMore() {
    this.currentPage += 1;
    this.isLoading = true;
    //this.store.dispatch(CollectionsActions.loadCollections({ page: this.currentPage, size: this.pageSize }));
  }

  trackById(index: number, collection: ICollection): string {
    return collection.id;
  }

    showMoreCard($event: PageEvent) {
      this.isLoading = true;
      this.collectionFacade.loadCollections($event.pageIndex + 1, this.pageSize)
    }

    switchLang(lang: any) {
      this.translate.use(lang?.value);
    }
}
