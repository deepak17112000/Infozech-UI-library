import type { Meta, StoryObj } from '@storybook/angular';
import { IzPanelComponent } from './iz-panel.component';

const meta: Meta<IzPanelComponent> = {
  title: 'Layout & Structure/Panel',
  component: IzPanelComponent,
  tags: ['autodocs'],
  args: { title: 'Panel Title', subtitle: 'A panel subtitle', bordered: true, flat: false },
};
export default meta;
type Story = StoryObj<IzPanelComponent>;

export const Default: Story = {};
export const Flat: Story = { args: { flat: true } };
export const NoBorder: Story = { args: { bordered: false } };
export const TitleOnly: Story = { args: { subtitle: '' } };
export const NoHeader: Story = { args: { title: '', subtitle: '' } };
