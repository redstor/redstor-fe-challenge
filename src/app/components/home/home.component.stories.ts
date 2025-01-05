import { Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { HomeComponent } from '@app/components';
import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCard, MatCardContent, MatCardImage } from '@angular/material/card';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatPaginatorModule } from '@angular/material/paginator';
import { TranslatePipe } from '@ngx-translate/core';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { collectionsReducer } from '@app/store';

const meta: Meta<HomeComponent> = {
  component: HomeComponent,
  title: 'HomeComponent',
  decorators: [
    moduleMetadata({
      imports: [
        CommonModule,
        RouterModule,
        MatCard,
        MatProgressBar,
        MatCardContent,
        MatCardImage,
        MatPaginatorModule,
        TranslatePipe,
        StoreModule.forRoot({ collections: collectionsReducer }),
        EffectsModule.forRoot([])
      ],
    })
  ]
};
export default meta;
type Story = StoryObj<HomeComponent>;

export const Primary: Story = {
  args: {}
};

export const Heading: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByText(/home works!/gi)).toBeTruthy();
  }
};
