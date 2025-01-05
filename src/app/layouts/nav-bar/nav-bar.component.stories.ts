import type { Meta, StoryObj } from '@storybook/angular';
import { NavBarComponent } from './nav-bar.component';
import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';

const meta: Meta<NavBarComponent> = {
  component: NavBarComponent,
  title: 'NavBarComponent'
};
export default meta;
type Story = StoryObj<NavBarComponent>;

export const Primary: Story = {
  args: {}
};

export const Heading: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByText(/nav-bar works!/gi)).toBeTruthy();
  }
};
