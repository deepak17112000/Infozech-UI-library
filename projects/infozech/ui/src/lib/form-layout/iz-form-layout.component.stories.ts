import type { Meta, StoryObj } from '@storybook/angular';
import { IzFormLayoutComponent } from './iz-form-layout.component';

const meta: Meta<IzFormLayoutComponent> = {
  title: 'Forms & Inputs/Form Layout',
  component: IzFormLayoutComponent,
  tags: ['autodocs'],
  args: { title: 'User Details', subtitle: 'Fill in the form below', variant: 'vertical' },
};
export default meta;
type Story = StoryObj<IzFormLayoutComponent>;

export const Vertical: Story = {};
export const Grid2Col: Story = { args: { variant: 'grid', columns: 2 } };
export const Grid3Col: Story = { args: { variant: 'grid', columns: 3, title: '3-column grid' } };
export const Horizontal: Story = { args: { variant: 'horizontal', title: 'Horizontal layout' } };
export const Compact: Story = { args: { compact: true, title: 'Compact form' } };
