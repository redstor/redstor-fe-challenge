import { Component, OnInit, inject, ChangeDetectionStrategy, DestroyRef, NO_ERRORS_SCHEMA, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UnsplashService } from '@app/services';
import { ICollection } from '@app/interfaces';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatProgressBarModule, MatCardModule, MatToolbarModule, MatButtonModule],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  schemas: [NO_ERRORS_SCHEMA]
})
export class HomeComponent implements OnInit {
  readonly unsplashService = inject(UnsplashService);
  readonly destroyRef = inject(DestroyRef);
  readonly cdr = inject(ChangeDetectorRef);

  isLoading = false;
  collections: ICollection[] = [];
  page = 1;
  perPage = 10;
  total = 0;

  ngOnInit(): void {
    console.log('HomeComponent initialized');
    this.loadCollections();
  }

loadCollections(): void {
  this.isLoading = true;

  this.unsplashService
    .listCollections(this.page, this.perPage)
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe({
      next: (res) => {
        const newResults = res?.results || [];
        this.collections = [...this.collections, ...newResults];
        this.cdr.markForCheck();
        this.total = res?.total ?? 0;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load collections', err);
        this.isLoading = false;
      },
    });
}



  loadMore(): void {
    this.page++;
    this.loadCollections();
  }

  trackById(index: number, item: ICollection) {
  return item.id;
}

}
