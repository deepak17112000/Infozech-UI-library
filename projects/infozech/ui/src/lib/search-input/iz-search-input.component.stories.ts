import type { Meta, StoryObj } from '@storybook/angular';
import { IzSearchInputComponent } from './iz-search-input.component';

const meta: Meta<IzSearchInputComponent> = {
  title: 'Forms & Inputs/Search Input',
  component: IzSearchInputComponent,
  tags: ['autodocs'],
  args: { placeholder: 'Search...', size: 'md' },
};
export default meta;
type Story = StoryObj<IzSearchInputComponent>;

export const Default: Story = {};
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };
export const Disabled: Story = { args: { disabled: true } };
