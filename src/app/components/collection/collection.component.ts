import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IPhoto } from '@app/interfaces';
import { UnsplashService } from '@app/services';

@Component({
  selector: 'app-collection',
  templateUrl: './collection.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CollectionComponent {
  private readonly unsplashService = inject(UnsplashService);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  // Signals instead of BehaviorSubjects
  readonly photos = signal<IPhoto[]>([]);
  readonly isLoading = signal<boolean>(false);

  constructor() {
   // this.loadCollectionPhotos();
  }

  ngOnInit() {
    this.loadCollectionPhotos();
  }

  private loadCollectionPhotos() {
    this.isLoading.set(true);
    const collectionId = this.activatedRoute.snapshot.params['collectionId'];

    this.unsplashService.listCollectionPhotos(collectionId).subscribe(photos => {
      this.photos.set(photos?.response?.results || []);
      this.isLoading.set(false);
    });
  }

  handleGotoPhoto(photo: IPhoto) {
    const collectionId = this.activatedRoute.snapshot.params['collectionId'];
    return this.router.navigate(['collection', collectionId, 'photo', photo.id]);
  }
}
