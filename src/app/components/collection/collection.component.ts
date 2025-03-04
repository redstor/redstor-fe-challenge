import { Component, OnInit, inject, signal, effect } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { IPhoto } from '@app/interfaces';
import { UnsplashService } from '@app/services';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-collection',
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatProgressBarModule, MatCardModule, MatIconModule],
  templateUrl: './collection.component.html'
})
export class CollectionComponent implements OnInit {
  private readonly unsplashService = inject(UnsplashService);

  private readonly router = inject(Router);

  private readonly activatedRoute = inject(ActivatedRoute);

  photos = signal<IPhoto[]>([]);

  isLoading = signal<boolean>(true);

  ngOnInit(): void {
    const collectionId = this.activatedRoute.snapshot.params['collectionId'];

    this.unsplashService.listCollectionPhotos(collectionId).subscribe(photos => {
      this.photos.set(photos?.response?.results || []);
      this.isLoading.set(false);
    });
  }

  handleGotoPhoto(photo: IPhoto) {
    const collectionId = this.activatedRoute.snapshot.params['collectionId'];
    this.router.navigate(['collection', collectionId, 'photo', photo.id]);
  }
}
