import { inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private translate = inject(TranslateService);
  collectionImgPath = '../../../assets/images'; // in an ideal world this should come from environment variable
  selectedLang = signal(`${this.collectionImgPath}/en.png`);
  currentLang = signal('en');

  setLanguage(lang: string) {
    this.selectedLang.set(`${this.collectionImgPath}/${lang}.png`);
    this.translate.use(lang);
    this.currentLang.set(lang);
  }
}
