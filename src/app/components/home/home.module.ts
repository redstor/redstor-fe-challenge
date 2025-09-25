import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home.component';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {MatButtonModule} from '@angular/material/button';

@NgModule({
  declarations: [],
  imports: [HomeComponent, CommonModule, RouterModule, MatToolbarModule, MatProgressBarModule, MatCardModule, MatButtonModule],
  exports: [HomeComponent]
})
export class HomeModule {}
