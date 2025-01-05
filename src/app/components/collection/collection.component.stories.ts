import { Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { CollectionComponent } from './collection.component';
import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { StoreModule } from '@ngrx/store';
import { collectionPhotosReducer } from '@app/store/collections-list';

const meta: Meta<CollectionComponent> = {
  component: CollectionComponent,
  title: 'CollectionComponent',
  decorators: [
    moduleMetadata({
      imports: [
        CommonModule,
        RouterModule.forRoot([]),
        MatCardModule,
        MatProgressBarModule,
        MatToolbarModule,
        MatIconModule,
        StoreModule.forRoot({}),
        StoreModule.forFeature('collectionPhoto', collectionPhotosReducer)
      ],
    }),
  ],
};
export default meta;
type Story = StoryObj<CollectionComponent>;

export const Primary: Story = {
  args: {}
};

export const Heading: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByText(/collection works!/gi)).toBeTruthy();
  }
};
