import type { Meta, StoryObj } from '@storybook/angular';
import { IzDashboardLayoutComponent } from './iz-dashboard-layout.component';

const meta: Meta<IzDashboardLayoutComponent> = {
  title: 'Layout & Structure/Dashboard Layout',
  component: IzDashboardLayoutComponent,
  tags: ['autodocs'],
  args: { sidebarCollapsed: false },
};
export default meta;
type Story = StoryObj<IzDashboardLayoutComponent>;

export const Default: Story = {};
export const SidebarCollapsed: Story = { args: { sidebarCollapsed: true } };
