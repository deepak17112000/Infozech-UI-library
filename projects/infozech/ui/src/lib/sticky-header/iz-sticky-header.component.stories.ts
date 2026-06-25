import type { Meta, StoryObj } from '@storybook/angular';
import { IzStickyHeaderComponent } from './iz-sticky-header.component';

const meta: Meta<IzStickyHeaderComponent> = {
  title: 'Layout & Structure/Sticky Header',
  component: IzStickyHeaderComponent,
  tags: ['autodocs'],
  args: { shadow: true, bordered: false, offsetTop: '0px' },
};
export default meta;
type Story = StoryObj<IzStickyHeaderComponent>;

export const Default: Story = {};
export const WithBorder: Story = { args: { bordered: true, shadow: false } };
export const NestedOffset: Story = { args: { offsetTop: '60px' } };
