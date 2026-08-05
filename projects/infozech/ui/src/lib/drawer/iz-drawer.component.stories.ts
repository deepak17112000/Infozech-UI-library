import type { Meta, StoryObj } from '@storybook/angular';
import { IzDrawerComponent } from './iz-drawer.component';

const meta: Meta<IzDrawerComponent> = {
  title: 'Loaders & Progress/Drawer',
  component: IzDrawerComponent,
  tags: ['autodocs'],
  args: { open: true, title: 'Site details', subtitle: 'MH-PUN-014', placement: 'right', size: 'sm', hasFooter: true },
};
export default meta;
type Story = StoryObj<IzDrawerComponent>;

/** Figma "Default (width 30 %)". */
export const Small30: Story = {};
/** Figma "width 50 %". */
export const Medium50: Story = { args: { size: 'md' } };
/** Figma "width 88 %". */
export const Large88: Story = { args: { size: 'lg' } };
export const Left: Story = { args: { placement: 'left' } };
export const WithBackButton: Story = { args: { backLabel: 'Properties' } };
export const ExplicitWidth: Story = { args: { width: '600px' } };
export const NoBackdropClose: Story = { args: { closeOnBackdrop: false } };
