import { ChangeDetectionStrategy, Component, OnInit, inject, signal, DestroyRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IBreadcrumb, IPhoto } from '../../interfaces';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CollectionsFacade } from '../../store/collections/collections.facade';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-collection',
  templateUrl: './collection.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CollectionComponent implements OnInit {
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  private readonly facade = inject(CollectionsFacade);

  readonly photos = signal<IPhoto[]>([]);
  readonly isLoading = signal(false);

  destroyRef = inject(DestroyRef);
  menuItem: IBreadcrumb[] = [
    { id: 1, title: 'Collections', path: '/' },
    { id: 2, title: 'Collection', path: '' }
  ];
  totalRecords = signal(0);
  collectionId = '';
  storage = (sessionStorage.getItem('collectionPaginator') || '0,10').split(',');
  currentPage = signal(Number(this.storage[0]));
  perPage = signal(Number(this.storage[1]));

  ngOnInit(): void {
    this.isLoading.set(true);
    this.collectionId = this.activatedRoute.snapshot.params['collectionId'];

    this.facade.loadPhotosByCollectionId(this.collectionId, this.currentPage() + 1, this.perPage());

    this.facade.isLoading$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.photos.update(() => this.facade.photos$());
      this.totalRecords.set(this.facade.total$());
      this.isLoading.set(false);
    });
  }

  onNavigateEvent(pageEvent: PageEvent) {
    sessionStorage.setItem('collectionPaginator', `${pageEvent.pageIndex},${pageEvent.pageSize}`);
    this.facade.loadPhotosByCollectionId(this.collectionId, pageEvent.pageIndex + 1, pageEvent.pageSize);
  }
}
