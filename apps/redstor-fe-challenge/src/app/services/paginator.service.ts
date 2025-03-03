import { inject, Injectable } from '@angular/core';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class PaginatorService extends MatPaginatorIntl {
  translate = inject(TranslateService);
  override getRangeLabel = (page: number, pageSize: number, length: number): string => {
    this.itemsPerPageLabel = `${this.translateKey('items_per_page')}`;
    return `${this.translateKey('Page')} ${page + 1} ${this.translateKey('of')} ${Math.ceil(length / pageSize)}`;
  };

  translateKey(key: string): string {
    return this.translate.instant(key);
  }
}
