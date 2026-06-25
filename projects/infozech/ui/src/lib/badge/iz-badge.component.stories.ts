import type { Meta, StoryObj } from '@storybook/angular';
import { IzBadgeComponent } from './iz-badge.component';

const meta: Meta<IzBadgeComponent> = {
  title: 'Data Display/Badge',
  component: IzBadgeComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'primary', 'success', 'warning', 'error', 'info'],
    },
    size: { control: 'select', options: ['sm', 'md'] },
    dot: { control: 'boolean' },
    count: { control: 'number' },
    maxCount: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<IzBadgeComponent>;

export const Default: Story = {
  args: { variant: 'default' },
  render: (args) => ({
    props: args,
    template: `<iz-badge [variant]="variant" [size]="size">Default</iz-badge>`,
  }),
};

export const Primary: Story = {
  args: { variant: 'primary' },
  render: (args) => ({
    props: args,
    template: `<iz-badge [variant]="variant" [size]="size">Primary</iz-badge>`,
  }),
};

export const Success: Story = {
  args: { variant: 'success' },
  render: (args) => ({
    props: args,
    template: `<iz-badge [variant]="variant" [size]="size">Active</iz-badge>`,
  }),
};

export const Warning: Story = {
  args: { variant: 'warning' },
  render: (args) => ({
    props: args,
    template: `<iz-badge [variant]="variant" [size]="size">Pending</iz-badge>`,
  }),
};

export const Error: Story = {
  args: { variant: 'error' },
  render: (args) => ({
    props: args,
    template: `<iz-badge [variant]="variant" [size]="size">Failed</iz-badge>`,
  }),
};

export const Info: Story = {
  args: { variant: 'info' },
  render: (args) => ({
    props: args,
    template: `<iz-badge [variant]="variant" [size]="size">Info</iz-badge>`,
  }),
};

export const Dot: Story = {
  args: { variant: 'primary', dot: true },
  render: (args) => ({
    props: args,
    template: `<iz-badge [variant]="variant" [dot]="dot"></iz-badge>`,
  }),
};

export const WithCount: Story = {
  args: { variant: 'error', count: 5 },
  render: (args) => ({
    props: args,
    template: `<iz-badge [variant]="variant" [count]="count" [maxCount]="maxCount">Alerts</iz-badge>`,
  }),
};

export const OverflowCount: Story = {
  args: { variant: 'error', count: 999, maxCount: 99 },
  render: (args) => ({
    props: args,
    template: `<iz-badge [variant]="variant" [count]="count" [maxCount]="maxCount">Alerts</iz-badge>`,
  }),
};
