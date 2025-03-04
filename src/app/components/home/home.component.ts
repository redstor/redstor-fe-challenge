import { Component, OnInit, inject, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { TranslateModule } from '@ngx-translate/core';
import { Store } from '@ngrx/store';
import * as CollectionsStore from '@app/store/collections';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatProgressBarModule,
    MatCardModule,
    TranslateModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {
  private store = inject(Store);

  isLoading = toSignal(this.store.select(CollectionsStore.CollectionsSelectors.selectIsLoading), { initialValue: false });

  collections = toSignal(this.store.select(CollectionsStore.CollectionsSelectors.selectCollections), { initialValue: [] });

  ngOnInit(): void {
    this.store.dispatch(CollectionsStore.CollectionsActions.loadCollections());
  }
}
