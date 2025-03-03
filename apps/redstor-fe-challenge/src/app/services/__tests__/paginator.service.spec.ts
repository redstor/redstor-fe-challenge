import { TestBed } from '@angular/core/testing';
import { PaginatorService } from '../paginator.service';
import { TranslateService } from '@ngx-translate/core';

describe('PaginatorService', () => {
  let service: PaginatorService;
  let translate: TranslateService;

  class TranslateServiceMock {
    instant = (val: string) => 'Page';
  }

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: TranslateService, useClass: TranslateServiceMock }]
    });
    service = TestBed.inject(PaginatorService);
    translate = TestBed.inject(TranslateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should translate word', () => {
    const result = service.translateKey('Page');

    expect(result).toEqual('Page');
  });
});
