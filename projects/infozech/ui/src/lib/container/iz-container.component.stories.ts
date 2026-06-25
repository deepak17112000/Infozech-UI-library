import type { Meta, StoryObj } from '@storybook/angular';
import { IzContainerComponent } from './iz-container.component';

const meta: Meta<IzContainerComponent> = {
  title: 'Layout & Structure/Container',
  component: IzContainerComponent,
  tags: ['autodocs'],
  args: { maxWidth: 'xl', centered: true },
};
export default meta;
type Story = StoryObj<IzContainerComponent>;

export const Default: Story = {};
export const Small: Story = { args: { maxWidth: 'sm' } };
export const Full: Story = { args: { maxWidth: 'full' } };
export const NotCentered: Story = { args: { centered: false } };
