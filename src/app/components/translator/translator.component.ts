import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLabel, MatOption, MatSelect } from '@angular/material/select';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-translator',
  standalone: true,
  imports: [MatSelect,FormsModule,MatLabel,MatOption,CommonModule],
  templateUrl: './translator.component.html',
  styleUrl: './translator.component.scss'
})
export class TranslatorComponent implements OnInit {
  private readonly translate = inject(TranslateService) 

  languages=[
    {value:'en', viewValue:'English'},
    {value:'es', viewValue:'Spanish'},
    {value:'ca', viewValue:'Catalan'},
    {value:'pt', viewValue:'Portugees'}
  ]
 selectedLang = 'en'; // just store the language code

  ngOnInit(): void {
  this.selectedLang = localStorage.getItem('lang') || 'en';
  this.translate.use(this.selectedLang);
}

setLang(lang: string) {
  this.selectedLang = lang;
  this.translate.use(lang);
  localStorage.setItem('lang', lang);
}

}
