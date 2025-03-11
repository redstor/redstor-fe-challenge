import type { Meta, StoryObj } from '@storybook/angular';
import { CollectionComponent } from './collection.component';
import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';

const meta: Meta<CollectionComponent> = {
  component: CollectionComponent,
  title: 'CollectionComponent'
};
export default meta;
type Story = StoryObj<CollectionComponent>;

export const Primary: Story = {
  args: {}
};
