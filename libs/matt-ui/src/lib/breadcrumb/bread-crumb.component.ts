import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

interface Crumb {
  path: string;
  label: string;
}

@Component({
  selector: 'breadcrumb',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './bread-crumb.component.html',
  styleUrls: ['./bread-crumb.component.scss'],
})
export class BreadCrumbComponent implements OnInit, OnDestroy {
  private _router: Router = inject(Router);
  private _subscription!: Subscription;

  breadcrumbs: Crumb[] = [];

  ngOnInit(): void {
    this._subscription = this._router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => this.updateBreadcrumbs());

    this.updateBreadcrumbs();
  }

  ngOnDestroy(): void {
    if (this._subscription) {
      this._subscription.unsubscribe();
    }
  }

  private updateBreadcrumbs(): void {
    const url = this._router.url;
    this.breadcrumbs = [{ label: 'Collections', path: '/' }];

    if (url.includes('/collection/')) {
      const collectionPath = url.split('/photo/')[0];
      this.breadcrumbs.push({ label: 'Collection', path: collectionPath });
    }

    if (url.includes('/photo/')) {
      this.breadcrumbs.push({ label: 'Photo', path: url });
    }
  }
}
