import type { Meta, StoryObj } from '@storybook/angular';
import { IzPageLayoutComponent } from './iz-page-layout.component';

const meta: Meta<IzPageLayoutComponent> = {
  title: 'Layout & Structure/Page Layout',
  component: IzPageLayoutComponent,
  tags: ['autodocs'],
  args: { variant: 'default' },
};
export default meta;
type Story = StoryObj<IzPageLayoutComponent>;

export const Default: Story = {};
export const SidebarLeft: Story = { args: { variant: 'sidebar-left' } };
export const SidebarRight: Story = { args: { variant: 'sidebar-right' } };
export const FullWidth: Story = { args: { variant: 'full-width' } };
