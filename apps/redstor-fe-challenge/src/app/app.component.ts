import { Component, inject, OnInit } from '@angular/core';
import { LanguageService } from './services';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  languageService = inject(LanguageService);
  languageList = ['en', 'pt'];
  

  ngOnInit(): void {
    sessionStorage.setItem('photoPaginator', '0,10');
    sessionStorage.setItem('collectionPaginator', '0,10');
    const lang = navigator.language.indexOf('-') > -1 ? navigator.language.split('-')[0].toLowerCase() : navigator.language.toLowerCase();
    this.languageService.setLanguage(this.supportedLanguage(lang));
  }

  supportedLanguage(lang: string): string {
    return this.languageList.findIndex(language => language === lang) > -1 ? lang : 'en';
  }
}
