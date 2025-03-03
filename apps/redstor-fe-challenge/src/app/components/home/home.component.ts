import { Component, OnInit, inject, ChangeDetectionStrategy, signal, DestroyRef, computed } from '@angular/core';
import { IBreadcrumb, ICollection } from '../../interfaces';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { BreadcrumbsComponent } from '../../shared/breadcrumbs/breadcrumbs.component';
import { CollectionsFacade } from '../../store';
import { HomeModule } from './home.module';
import { TranslateModule } from '@ngx-translate/core';
import { GalleryComponent } from '../../shared/gallery/gallery.component';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  standalone: true,
  imports: [CommonModule, MatProgressBarModule, BreadcrumbsComponent, HomeModule, TranslateModule, GalleryComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit {
  private readonly facade = inject(CollectionsFacade);

  isLoading = signal(false);
  collections = signal<ICollection[]>([]);
  menuItem: IBreadcrumb[] = [{ id: 1, title: 'Collections', path: '' }];
  destroyRef = inject(DestroyRef);
  totalRecords = signal(0);
  storage = (sessionStorage.getItem('photoPaginator') || '0,10').split(',');
  currentPage = signal(Number(this.storage[0]));
  perPage = signal(Number(this.storage[1]));

  ngOnInit(): void {
    sessionStorage.setItem('collectionPaginator', '0,10');
    this.facade.loadCollections(this.currentPage() + 1, this.perPage());

    this.facade.isLoading$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.collections.set(computed(() => this.facade.collections$())());
      this.totalRecords.set(this.facade.total$());
      this.isLoading.set(false);
    });
  }

  onNavigateEvent(pageEvent: PageEvent) {
    sessionStorage.setItem('photoPaginator', `${pageEvent.pageIndex},${pageEvent.pageSize}`);
    sessionStorage.setItem('collectionPaginator', '0,10');
    this.facade.loadCollections(pageEvent.pageIndex + 1, pageEvent.pageSize);
  }
}
