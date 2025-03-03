import { TestBed } from '@angular/core/testing';
import { LanguageService } from '../language.service';
import { TranslateService } from '@ngx-translate/core';

describe('LanguageService', () => {
  let service: LanguageService;

  class TranslateServiceMock {
    use = () => {};
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: TranslateService, useClass: TranslateServiceMock }]
    });
    service = TestBed.inject(LanguageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set a language', () => {
    service.currentLang.set('en');

    service.setLanguage('pt');

    expect(service.currentLang()).toEqual('pt');
    expect(service.selectedLang()).toEqual(`${service.collectionImgPath}/pt.png`);
  });
});
