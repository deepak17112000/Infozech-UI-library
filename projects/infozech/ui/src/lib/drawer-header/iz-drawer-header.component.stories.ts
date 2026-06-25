import type { Meta, StoryObj } from '@storybook/angular';
import { IzDrawerHeaderComponent } from './iz-drawer-header.component';

const meta: Meta<IzDrawerHeaderComponent> = {
  title: 'Loaders & Progress/Drawer Header',
  component: IzDrawerHeaderComponent,
  tags: ['autodocs'],
  args: { title: 'Edit User' },
};
export default meta;
type Story = StoryObj<IzDrawerHeaderComponent>;

export const Default: Story = {};
export const WithSubtitle: Story = { args: { subtitle: 'Update user information below' } };
export const WithBackNavigation: Story = { args: { backLabel: 'Users list', title: 'Edit User #42' } };
