import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, ChangeDetectionStrategy, OnDestroy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { RouterModule } from '@angular/router';
import { ICollection } from '@app/interfaces';
import { UnsplashService } from '@app/services';
import { BehaviorSubject, map, Observable, Subject, switchMap, take, takeUntil, tap } from 'rxjs';
import { provideTranslateService, TranslatePipe } from '@ngx-translate/core';
import { TranslatorComponent } from "../translator/translator.component";
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClientModule } from '@angular/common/http';

// toDo Transform this module in a standalone component
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  providers: [
    provideTranslateService({
      loader : provideTranslateHttpLoader({
        prefix: '/assets/i18n/',
        suffix: '.json'
      }),
      fallbackLang: 'en',
      lang: 'en'
    })
  ],
  imports: [CommonModule, HttpClientModule, RouterModule, MatToolbarModule, MatProgressBarModule, MatCardModule, MatPaginatorModule, TranslatePipe, TranslatorComponent]
})
export class HomeComponent implements OnInit, OnDestroy {
  
  readonly unsplashService: UnsplashService = inject(UnsplashService);

  // toDo Why the changes are not reflected in the UI?
  isLoading: boolean = false;
  collections$?: Observable<ICollection[]>;
  private paginationSubject = new BehaviorSubject({
    page: 1, //this will be my initial page
    perPage: 10 // initial page size
  });

  pagination$ = this.paginationSubject.asObservable(); // observable for reactive changes

  pagination = {
    page: 1,
    perPage: 10,
    total: 0
  };
  protected destroyRef$ = new Subject<void>()

  ngOnInit(): void {
    // toDo Improve this call using the store (ngrx)
    this.isLoading = true;

    // toDo What's happening with this subscription in case the component is destroyed? ngOnDestroy set up with the takeUntil the component is destroyed
    // toDo Is there another way to do this operation? new way set up with and observable, this also allows for data transformation
    // toDo Could we add a pagination? this is done with the Material Paginator and as a subcription, accomodating a reactive reload of the data.

    // Setting up pipe to transform the data
    this.collections$ = this.pagination$.pipe(
      tap(() => this.isLoading = true),
      switchMap(({ page, perPage }) =>
        this.unsplashService.listCollections({ page, perPage })
      ),
      tap(collectionResults => {
        this.isLoading = false; //stopping once data is done loading
        this.pagination.total = collectionResults?.response?.total ?? 0
      }),
      map(collections => collections.response?.results ?? []),
      takeUntil(this.destroyRef$)
    )
 }

  onPageChange(event: PageEvent) {
    this.paginationSubject.next({
      page: event.pageIndex + 1,
      perPage:event.pageSize
    })
  }

  ngOnDestroy(): void {
    this.destroyRef$.next();  
    this.destroyRef$.complete();
  }
}
