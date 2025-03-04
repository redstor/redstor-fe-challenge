import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UnsplashService } from '@app/services';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-photo',
  templateUrl: './photo.component.html',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatProgressBarModule,
    MatCardModule,
    MatIconModule,
    MatToolbarModule
  ]
})
export class PhotoComponent implements OnInit {
  private readonly unsplashService = inject(UnsplashService);

  private readonly router = inject(Router);

  private readonly activatedRoute = inject(ActivatedRoute);

  photo = signal<any>(null);

  isLoading = signal<boolean>(true);

  ngOnInit(): void {
    const photoId = this.activatedRoute.snapshot.params['photoId'];

    this.unsplashService.getPhoto(photoId).subscribe(photoResponse => {
      if (photoResponse && photoResponse.response) {
        this.photo.set(photoResponse.response);
      }
      this.isLoading.set(false);
    });
  }

  handleGotoCollection() {
    const collectionId = this.activatedRoute.snapshot.params['collectionId'];
    this.router.navigate(['collection', collectionId]);
  }
}
