import type { Meta, StoryObj } from '@storybook/angular';
import { IzTooltipComponent } from './iz-tooltip.component';

const meta: Meta<IzTooltipComponent> = {
  title: 'Data Display/Tooltip',
  component: IzTooltipComponent,
  tags: ['autodocs'],
  argTypes: {
    placement: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
    disabled: { control: 'boolean' },
    content: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<IzTooltipComponent>;

const buttonTemplate = (content: string, placement: string, disabled = false) => ({
  props: { content, placement, disabled },
  template: `
    <div style="display:flex;align-items:center;justify-content:center;height:120px;">
      <iz-tooltip [content]="content" [placement]="placement" [disabled]="disabled">
        <button style="padding:8px 16px;cursor:pointer;">Hover me</button>
      </iz-tooltip>
    </div>
  `,
});

export const Top: Story = {
  args: { content: 'Tooltip on top', placement: 'top' },
  render: (args) => buttonTemplate(args.content ?? '', args.placement ?? 'top'),
};

export const Bottom: Story = {
  args: { content: 'Tooltip on bottom', placement: 'bottom' },
  render: (args) => buttonTemplate(args.content ?? '', args.placement ?? 'bottom'),
};

export const Left: Story = {
  args: { content: 'Tooltip on left', placement: 'left' },
  render: (args) => buttonTemplate(args.content ?? '', args.placement ?? 'left'),
};

export const Right: Story = {
  args: { content: 'Tooltip on right', placement: 'right' },
  render: (args) => buttonTemplate(args.content ?? '', args.placement ?? 'right'),
};

export const Disabled: Story = {
  args: { content: 'Will not appear', placement: 'top', disabled: true },
  render: (args) => buttonTemplate(args.content ?? '', args.placement ?? 'top', true),
};
