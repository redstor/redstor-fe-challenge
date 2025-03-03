import { Component, OnInit, inject, signal, DestroyRef, ChangeDetectionStrategy, computed } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { IBreadcrumb, IPhoto } from '../../interfaces';
import { LanguageService, UnsplashService } from '../../services';
import { BehaviorSubject, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-photo',
  templateUrl: './photo.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PhotoComponent implements OnInit {
  private readonly unsplashService: UnsplashService = inject(UnsplashService);
  private readonly router: Router = inject(Router);
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  languageService = inject(LanguageService);

  readonly photo$: BehaviorSubject<IPhoto> = new BehaviorSubject<IPhoto>({} as IPhoto);
  readonly isLoading = signal(false);
  photoId = '';
  destroyRef = inject(DestroyRef);
  menuItem: IBreadcrumb[] = [
    { id: 1, title: 'Collections', path: '/' },
    { id: 2, title: 'Collection', path: '' },
    { id: 2, title: 'Photo', path: '' }
  ];
  currentLang = computed(() => this.languageService.currentLang());

  ngOnInit(): void {
    this.photoId = this.activatedRoute.snapshot.params['photoId'];
    this.isLoading.set(true);
    this.unsplashService
      .getPhoto(this.photoId)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        mergeMap(photo => {
          return of({
            ...photo.response
          } as Partial<IPhoto>);
        })
      )
      .subscribe(photo => {
        this.photo$.next(photo as IPhoto);
        this.isLoading.set(false);
      });
  }

  transalateKey(obj: Object[]): string {
    let index = -1;
    let translated = '';
    for (let i = 0; i < Object.keys(obj).length; i++) {
      if (Object.keys(obj)[i] === this.currentLang()) {
        index = i;
        break;
      }
    }

    Object.values(obj).forEach((val, idx) => {
      if (idx === index) {
        translated = val.toString().replace(`${this.photoId}`, '').replaceAll('-', ' ').trim();
      }
    });

    return translated;
  }
}
