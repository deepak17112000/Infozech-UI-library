import type { Meta, StoryObj } from '@storybook/angular';
import { IzTagComponent } from './iz-tag.component';

const meta: Meta<IzTagComponent> = {
  title: 'Data Display/Tag',
  component: IzTagComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'primary', 'success', 'warning', 'error'] },
    size: { control: 'select', options: ['sm', 'md'] },
    removable: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzTagComponent>;

export const Default: Story = {
  args: { variant: 'default', size: 'md' },
  render: (args) => ({
    props: args,
    template: `<iz-tag [variant]="variant" [size]="size">Default</iz-tag>`,
  }),
};

export const Primary: Story = {
  args: { variant: 'primary', size: 'md' },
  render: (args) => ({
    props: args,
    template: `<iz-tag [variant]="variant" [size]="size">Primary</iz-tag>`,
  }),
};

export const Success: Story = {
  args: { variant: 'success', size: 'md' },
  render: (args) => ({
    props: args,
    template: `<iz-tag [variant]="variant" [size]="size">Active</iz-tag>`,
  }),
};

export const Warning: Story = {
  args: { variant: 'warning', size: 'md' },
  render: (args) => ({
    props: args,
    template: `<iz-tag [variant]="variant" [size]="size">Pending</iz-tag>`,
  }),
};

export const Error: Story = {
  args: { variant: 'error', size: 'md' },
  render: (args) => ({
    props: args,
    template: `<iz-tag [variant]="variant" [size]="size">Failed</iz-tag>`,
  }),
};

export const Removable: Story = {
  args: { variant: 'primary', size: 'md', removable: true },
  render: (args) => ({
    props: args,
    template: `<iz-tag [variant]="variant" [size]="size" [removable]="removable">Design System</iz-tag>`,
  }),
};

export const Small: Story = {
  args: { variant: 'default', size: 'sm' },
  render: (args) => ({
    props: args,
    template: `<iz-tag [variant]="variant" [size]="size">Small Tag</iz-tag>`,
  }),
};
