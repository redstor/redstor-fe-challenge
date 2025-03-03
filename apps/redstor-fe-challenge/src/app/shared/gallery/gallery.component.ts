import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { IPhoto } from '../../interfaces';
import { TranslateModule } from '@ngx-translate/core';
import { MatPaginatorIntl, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { PaginatorService } from '../../services/paginator.service';
import { LanguageService } from '../../services';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, TranslateModule, MatIconModule, MatPaginatorModule],
  providers: [{ provide: MatPaginatorIntl, useClass: PaginatorService }],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent {
  @Input() itemList: any[] = [];
  @Input() totalRecords = signal(0);
  @Input({ required: true }) isPhotoMode = false;
  @Input() perPage = 10;
  @Input() currentPage = 0;
  @Output() navigateEvent = new EventEmitter<PageEvent>();

  languageService = inject(LanguageService);

  pageSizeOptions = [10, 20, 30];
  // perPage = 10;
  //page = 0;

  private readonly router: Router = inject(Router);
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);

  handleGotoPhoto(photo: IPhoto) {
    const collectionId = this.activatedRoute.snapshot.params['collectionId'];
    return this.router.navigate(['collection', collectionId, 'photo', photo.id]);
  }

  onPageEvent(pageEvent: PageEvent) {
    this.navigateEvent.emit(pageEvent);
  }
}
