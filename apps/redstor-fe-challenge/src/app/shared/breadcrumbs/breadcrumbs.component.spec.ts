import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreadcrumbsComponent } from './breadcrumbs.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';
import { RouterTestingModule } from '@angular/router/testing';

describe('BreadcrumbsComponent', () => {
  let component: BreadcrumbsComponent;
  let fixture: ComponentFixture<BreadcrumbsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadcrumbsComponent, RouterTestingModule, TranslateModule.forRoot()],
      providers: [TranslateService, LanguageService]
    }).compileComponents();

    fixture = TestBed.createComponent(BreadcrumbsComponent);
    component = fixture.componentInstance;
    component.menuItem = [{ id: 1, title: 'Collections', path: '' }];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have collections title', () => {
    const ele: HTMLElement = fixture.nativeElement;
    const anchor = ele.querySelector('a');

    expect(anchor?.hasAttribute('class')).toBe(true);
    expect(anchor?.childNodes[0].textContent).toBe('Collections');
  });
});
