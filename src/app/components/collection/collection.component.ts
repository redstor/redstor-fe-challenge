import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { IPhoto } from '@app/interfaces';
import { UnsplashService } from '@app/services';
import { TranslatePipe } from '@ngx-translate/core';
import { TranslatorComponent } from '../translator/translator.component';

@Component({
  selector: 'app-collection',
  templateUrl: './collection.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  providers: [
    
  ],
  imports: [CommonModule, RouterModule, MatToolbarModule, MatProgressBarModule, MatCardModule, MatIconModule, TranslatePipe, TranslatorComponent],

})
export class CollectionComponent {
  private readonly unsplashService: UnsplashService = inject(UnsplashService);
  private readonly router: Router = inject(Router);
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);

  // readonly photos$: BehaviorSubject<IPhoto[]> = new BehaviorSubject<IPhoto[]>([]);
  // toDo Is there another way using new Angular features to replace rjxs
  // readonly isLoading$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  readonly photos = signal<IPhoto[]>([])
  readonly isLoading = signal<boolean>(false)

  // also changing collectionID to signal
  readonly collectionId = signal<string>(this.activatedRoute.snapshot.params['collectionId'])


  constructor() {
    effect(() => {
      if (!this.collectionId()) return;
      this.isLoading.set(true);
      this.unsplashService.listCollectionPhotos(this.collectionId()).subscribe(photos => {
        this.photos.set(photos?.response?.results || []);
        this.isLoading.set(false);
      });
    },{allowSignalWrites:true})
  }

  handleGotoPhoto(photo: IPhoto) {
    const collectionId = this.activatedRoute.snapshot.params['collectionId'];
    return this.router.navigate(['collection', collectionId, 'photo', photo.id]);
  }
}
