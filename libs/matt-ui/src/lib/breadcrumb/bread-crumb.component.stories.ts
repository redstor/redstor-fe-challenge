import type { Meta, StoryObj } from '@storybook/angular';
import { BreadCrumbComponent } from './bread-crumb.component';
import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';

const meta: Meta<BreadCrumbComponent> = {
  component: BreadCrumbComponent,
  title: 'BreadCrumbComponent',
};
export default meta;
type Story = StoryObj<BreadCrumbComponent>;

export const Primary: Story = {
  args: {}
};

