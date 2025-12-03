import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IPhoto } from '@app/interfaces';
import { UnsplashService } from '@app/services';
import { BehaviorSubject, Observable, map } from 'rxjs';

// toDo Is there a way to improve the rendering strategy in this component?
@Component({
  selector: 'app-photo',
  templateUrl: './photo.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PhotoComponent implements OnInit {
  private readonly unsplashService: UnsplashService = inject(UnsplashService);
  private readonly router: Router = inject(Router);
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);

  photo$: Observable<IPhoto> = new BehaviorSubject<IPhoto>({} as IPhoto);
  readonly isLoading$: Observable<boolean> = this.photo$.pipe(map(p => !p));

  ngOnInit(): void {
    const photoId = this.activatedRoute.snapshot.params['photoId'];

    // toDo Is there a better way to improve this object mapping?
    this.photo$ = this.unsplashService.getPhoto(photoId).pipe(
      map((photoResponse : any) => {
        const photo : IPhoto = {
          user: photoResponse.response?.user! as IPhoto['user'],
          urls: photoResponse.response?.urls! as IPhoto['urls'],
          alt_description: photoResponse.response?.alt_description!,
          id: photoResponse.response?.id!,
          likes: photoResponse.response?.likes!,
          description: photoResponse.response?.description!,
          width: 0,
          height: 0,
          color: '',
          links: {
            self: '',
            html: '',
            download: '',
            download_location: ''
          },
          views: photoResponse.response?.views 
        }
        return photo;
      })
    )
  }

  handleGotoCollection() {
    const collectionId = this.activatedRoute.snapshot.params['collectionId'];
    return this.router.navigate(['collection', collectionId]);
  }
}
