import { Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { PhotoComponent } from './photo.component';
import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { NgxGalleryModule } from '@kolkov/ngx-gallery';

const meta: Meta<PhotoComponent> = {
  component: PhotoComponent,
  title: 'PhotoComponent',
  decorators: [
    moduleMetadata({
      imports: [
        CommonModule,
        RouterModule.forRoot([]), // Add routes if needed
        MatToolbarModule,
        MatProgressBarModule,
        MatCardModule,
        MatIconModule,
        NgxGalleryModule,
      ],
    }),
  ],
};
export default meta;
type Story = StoryObj<PhotoComponent>;

export const Primary: Story = {
  args: {}
};

export const Heading: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByText(/photo works!/gi)).toBeTruthy();
  }
};
