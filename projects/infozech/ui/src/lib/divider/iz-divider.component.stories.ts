import type { Meta, StoryObj } from '@storybook/angular';
import { IzDividerComponent } from './iz-divider.component';

const meta: Meta<IzDividerComponent> = {
  title: 'Layout & Structure/Divider',
  component: IzDividerComponent,
  tags: ['autodocs'],
  args: { orientation: 'horizontal', dashed: false },
};
export default meta;
type Story = StoryObj<IzDividerComponent>;

export const Default: Story = {};
export const WithLabel: Story = { args: { label: 'OR' } };
export const Dashed: Story = { args: { dashed: true } };
export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => ({ props: args, template: `<div style="display:flex;align-items:center;gap:12px;height:40px"><span>Left</span><iz-divider orientation="vertical"></iz-divider><span>Right</span></div>` }),
};
