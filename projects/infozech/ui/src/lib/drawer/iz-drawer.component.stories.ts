import type { Meta, StoryObj } from '@storybook/angular';
import { IzDrawerComponent } from './iz-drawer.component';

const meta: Meta<IzDrawerComponent> = {
  title: 'Loaders & Progress/Drawer',
  component: IzDrawerComponent,
  tags: ['autodocs'],
  args: { open: true, title: 'Drawer Title', placement: 'right', width: '400px' },
};
export default meta;
type Story = StoryObj<IzDrawerComponent>;

export const Right: Story = {};
export const Left: Story = { args: { placement: 'left' } };
export const Bottom: Story = { args: { placement: 'bottom', height: '50vh' } };
export const WideDrawer: Story = { args: { width: '600px' } };
export const NoBackdropClose: Story = { args: { closeOnBackdrop: false } };
