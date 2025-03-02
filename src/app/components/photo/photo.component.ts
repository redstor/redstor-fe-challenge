import { Component, OnInit, inject, WritableSignal, signal, computed } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IPhoto } from '@app/interfaces';
import { UnsplashService } from '@app/services';
import { MatIcon } from '@angular/material/icon';
import {
  MatCard,
  MatCardAvatar,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import { MatProgressBar } from '@angular/material/progress-bar';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Full } from 'unsplash-js/dist/methods/photos/types';

// toDo Is there a way to improve the rendering strategy in this component?
@Component({
  selector: 'app-photo',
  templateUrl: './photo.component.html',
  standalone: true,
  imports: [
    CommonModule,
    MatIcon,
    MatCardContent,
    MatCardImage,
    MatCardTitle,
    MatCardAvatar,
    MatCardSubtitle,
    MatCardHeader,
    MatCard,
    MatProgressBar,
    RouterLink,
    NgOptimizedImage,
  ]
})
export class PhotoComponent implements OnInit {
  private readonly unsplashService: UnsplashService = inject(UnsplashService);
  private readonly router: Router = inject(Router);
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);

  readonly photo: WritableSignal<IPhoto> = signal<IPhoto>({} as IPhoto);
  readonly isLoading = computed(() => this.photo().id == undefined);

  ngOnInit(): void {
    const photoId = this.activatedRoute.snapshot.params['photoId'];

    this.unsplashService.getPhoto(photoId).subscribe((photo) => {
      // toDo Is there a better way to improve this object mapping?
      console.log(photo);
      this.photo.set(photo.response as unknown as IPhoto);
    });
  }

  handleGotoCollection() {
    const collectionId = this.activatedRoute.snapshot.params['collectionId'];
    return this.router.navigate(['collection', collectionId]);
  }
}
