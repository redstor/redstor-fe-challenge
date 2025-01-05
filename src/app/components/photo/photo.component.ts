import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IPhoto, IPhotoSingle } from '@app/interfaces';
import { UnsplashService } from '@app/services';
import { NgxGalleryImage, NgxGalleryOptions } from '@kolkov/ngx-gallery';
import { BehaviorSubject, Observable, map } from 'rxjs';

// toDo Is there a way to improve the rendering strategy in this component?
@Component({
  selector: 'app-photo',
  templateUrl: './photo.component.html',
  styleUrls: ['./photo.component.scss'],
})
export class PhotoComponent implements OnInit {
closeEventHandler() {
throw new Error('Method not implemented.');
}
  private readonly unsplashService: UnsplashService = inject(UnsplashService);
  private readonly router: Router = inject(Router);
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  showFlag: boolean = false;
  selectedImageIndex: number = -1;
  galleryOptions: NgxGalleryOptions[] = [
    {
      width: '100%',
      height: 'auto',
      imagePercent: 100,
      fullWidth: true,
      thumbnailsPercent: 25,
      thumbnailsMargin: 0,
      thumbnailMargin: 4,
      imageAutoPlay: true,
      imageAutoPlayInterval: 2000,
      imageAutoPlayPauseOnHover: true,
      previewArrows: true,
      breakpoint: 500,
      thumbnailsColumns: 2,
      thumbnailsArrows: true,
      previewFullscreen: true,
  
    }
  ];

  galleryImages: NgxGalleryImage[] = [];


  readonly photo$: BehaviorSubject<IPhotoSingle> = new BehaviorSubject<IPhotoSingle>({} as IPhotoSingle);
  readonly isLoading$: Observable<boolean> = this.photo$.pipe(map(p => !p));
imageObject: any;

  ngOnInit(): void {
    const photoId = this.activatedRoute.snapshot.params['photoId'];

    this.unsplashService.getPhoto(photoId).subscribe(photo => {
      console.log(photo)
      // toDo Is there a better way to improve this object mapping?
      this.photo$.next(photo.response as unknown as IPhotoSingle);
      this.galleryImages = this.mapRelatedCollectionImages(photo?.response?.related_collections?.results);

    });
  }

  handleGotoCollection() {
    const collectionId = this.activatedRoute.snapshot.params['collectionId'];
    return this.router.navigate(['collection', collectionId]);
  }

  showLightbox(index: any) {
    this.selectedImageIndex = index;
    this.showFlag = true;
  }

   mapRelatedCollectionImages(relatedCollections?: any[]): NgxGalleryImage[] {
    // Return an empty array if relatedCollections is undefined or empty
    if (!relatedCollections?.length) {
      return [];
    }
  
    // Map the preview photos to the desired gallery format
    const relatedCollection = relatedCollections[0];
  
    return relatedCollections.flatMap((relatedCollection) => 
      relatedCollection.preview_photos.map((previewPhoto: { urls: { full: any; }; }) => ({
        small: previewPhoto.urls.full,
        medium: previewPhoto.urls.full,
        big: previewPhoto.urls.full
      }))
    );
  }

    // Handle image change event
    onImageChange(event: any): void {
      console.log('Image changed', event);
    }
  
    // Handle preview open event
    onPreviewOpen(): void {
      console.log('Preview opened');
    }
  
    // Handle preview close event
    onPreviewClose(): void {
      console.log('Preview closed');
    }


}
