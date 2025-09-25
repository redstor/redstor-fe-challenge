import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IPhoto } from '@app/interfaces';
import { UnsplashService } from '@app/services';
import { Observable, of, switchMap, map, catchError, startWith, tap } from 'rxjs';

@Component({
  selector: 'app-photo',
  templateUrl: './photo.component.html'
})
export class PhotoComponent implements OnInit {
  private readonly unsplashService: UnsplashService = inject(UnsplashService);
  private readonly router: Router = inject(Router);
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);

  photo$!: Observable<IPhoto | null>;
  isLoading$!: Observable<boolean>;

  ngOnInit(): void {
    this.photo$ = this.activatedRoute.paramMap.pipe(
      map(params => params.get('photoId')),
      switchMap(photoId => {
        if (!photoId) return of(null);

        return this.unsplashService.getPhoto(photoId).pipe(
          map(resp => this.mapToIPhoto(resp)),
          tap(() => {}),
          catchError(err => {
            console.error('Error fetching photo:', err);
            return of(null);
          }),
          startWith(null)
        );
      })
    );

    // Reactive loading state
    this.isLoading$ = this.photo$.pipe(
      map(photo => photo === null)
    );
  }

  handleGotoCollection(): void {
    const collectionId = this.activatedRoute.snapshot.paramMap.get('collectionId');
    if (!collectionId) return;
    this.router.navigate(['collection', collectionId]).catch(err => console.error(err));
  }

  /** Map API response to IPhoto interface safely */
  private mapToIPhoto(response: any): IPhoto {
    const user = response?.user ?? {};
    const profile_image = user?.profile_image ?? { large: '', medium: '', small: '' };
    const urls = response?.urls ?? { raw: '', full: '', regular: '', small: '', thumb: '', small_s3: '' };
    const links = response?.links ?? { self: '', html: '', download: '', download_location: '' };

    return {
      id: response?.id ?? '',
      width: response?.width ?? 0,
      height: response?.height ?? 0,
      color: response?.color ?? '',
      description: response?.description ?? '',
      alt_description: response?.alt_description ?? '',
      urls,
      links,
      user: {
        id: user.id ?? '',
        username: user.username ?? '',
        name: user.name ?? '',
        first_name: user.first_name ?? '',
        last_name: user.last_name ?? '',
        profile_image: {
          large: profile_image.large ?? '',
          medium: profile_image.medium ?? '',
          small: profile_image.small ?? ''
        },
        portfolio_url: user.portfolio_url ?? '',
        location: user.location ?? ''
      },
      likes: response?.likes ?? 0,
      views: response?.views ?? 0
    };
  }
}
