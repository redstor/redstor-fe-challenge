import { Component, computed, inject, Input } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { IBreadcrumb } from '../../interfaces';
import { LanguageService } from '../../services';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [RouterModule, TranslateModule],
  templateUrl: './breadcrumbs.component.html',
  styleUrl: './breadcrumbs.component.scss'
})
export class BreadcrumbsComponent {
  @Input({ required: true }) menuItem: IBreadcrumb[] = [];
  private readonly router: Router = inject(Router);
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  translate = inject(TranslateService);
  languageService = inject(LanguageService);

  selectedLang = computed(() => this.languageService.selectedLang());

  handleGotoCollection() {
    const collectionId = this.activatedRoute.snapshot.params['collectionId'];
    return this.router.navigate(['collection', collectionId]);
  }

  toggleLanguage() {
    const lang = this.selectedLang().indexOf('en.png') > -1 ? 'pt' : 'en';
    this.languageService.setLanguage(lang);
  }
}
