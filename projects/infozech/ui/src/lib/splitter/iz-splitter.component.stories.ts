import type { Meta, StoryObj } from '@storybook/angular';
import { IzSplitterComponent } from './iz-splitter.component';

const meta: Meta<IzSplitterComponent> = {
  title: 'Layout & Structure/Splitter',
  component: IzSplitterComponent,
  tags: ['autodocs'],
  args: { orientation: 'horizontal', initialSize: 50, minSize: 15, maxSize: 85 },
};
export default meta;
type Story = StoryObj<IzSplitterComponent>;

export const Horizontal: Story = {
  render: (args) => ({ props: args, template: `<div style="height:300px"><iz-splitter orientation="horizontal"><div izPrimary style="padding:16px;background:#f5f5f5">Left pane</div><div izSecondary style="padding:16px">Right pane</div></iz-splitter></div>` }),
};
export const Vertical: Story = {
  render: (args) => ({ props: args, template: `<div style="height:400px"><iz-splitter orientation="vertical"><div izPrimary style="padding:16px;background:#f5f5f5">Top pane</div><div izSecondary style="padding:16px">Bottom pane</div></iz-splitter></div>` }),
};
