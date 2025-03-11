import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  WritableSignal,
  signal
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UnsplashService } from '@app/services';
import { IPhoto } from '@app/interfaces';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatCard, MatCardContent, MatCardImage } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-collection',
  templateUrl: './collection.component.html',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatProgressBar,
    MatCard,
    MatCardImage,
    MatCardContent,
    MatIcon,
    TranslatePipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CollectionComponent implements OnInit {
  private readonly unsplashService: UnsplashService = inject(UnsplashService);
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);

  readonly photos = signal<IPhoto[]>([]);
  readonly isLoading: WritableSignal<boolean> = signal<boolean>(false);

  ngOnInit(): void {
    this.isLoading.set(true);
    const collectionId = this.activatedRoute.snapshot.params['collectionId'];

    this.unsplashService.listCollectionPhotos(collectionId).subscribe(photos => {
      console.log(photos);
      this.photos.set(photos?.response?.results || []);
      this.isLoading.set(false);
    });
  }
}
