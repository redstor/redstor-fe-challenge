import {
  Component,
  OnInit,
  inject,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Signal,
  HostListener
} from '@angular/core';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatCard, MatCardContent, MatCardImage } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UnsplashService } from '@app/services';
import { ICollection } from '@app/interfaces';
import { CollectionsFacade, CollectionsSelectors } from '@app/store';
import { Observable, timeout } from 'rxjs';
import { Store } from '@ngrx/store';
import { collections } from 'unsplash-js/dist/internals';


// toDo Transform this module in a standalone component
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  imports: [
    CommonModule,
    MatProgressBar,
    MatCard,
    RouterLink,
    MatCardContent,
    MatCardImage
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit {
  readonly store = inject(Store);
  private readonly _collections: CollectionsFacade = inject(CollectionsFacade);

  isLoading: Observable<boolean> = this.store.select(CollectionsSelectors.isLoading);
  collections: Signal<ICollection[]> = this._collections.collections;

  private pageIndex = 1;
  private readonly pageSize = 3;
  total: Signal<number> = this._collections.total;

  ngOnInit(): void {
    this._collections.loadCollections(this.pageIndex, this.pageSize);
  }

   loadMoreCollections(): void {
    // it was exceeding the limit too often so make total smaller
     if (this.collections().length >= (this.total() / 30)) {
       return;
     }

     this._collections.loadCollections(this.pageIndex, this.pageSize);
     this.pageIndex++;
  }

  @HostListener('window:scroll', ['$event'])
  onScroll(): void {
    const windowHeight = window.innerHeight;
    const scrollY = window.scrollY;
    const documentHeight = document.documentElement.scrollHeight;

    if (windowHeight + scrollY >= documentHeight) {
     this.loadMoreCollections();
    }
  }
}
