import type { Meta, StoryObj } from '@storybook/angular';
import { IzCardComponent } from './iz-card.component';

const meta: Meta<IzCardComponent> = {
  title: 'Data Display/Card',
  component: IzCardComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'outlined', 'elevated'] },
    padding: { control: 'select', options: ['sm', 'md', 'lg'] },
    clickable: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzCardComponent>;

export const Default: Story = {
  args: { title: 'Card Title', subtitle: 'Card subtitle', variant: 'default', padding: 'md' },
  render: (args) => ({
    props: args,
    template: `
      <iz-card [title]="title" [subtitle]="subtitle" [variant]="variant" [padding]="padding">
        <p style="margin:0;color:var(--iz-text-secondary)">This is the card body content area.</p>
      </iz-card>
    `,
  }),
};

export const Outlined: Story = {
  args: { title: 'Outlined Card', variant: 'outlined', padding: 'md' },
  render: (args) => ({
    props: args,
    template: `
      <iz-card [title]="title" [variant]="variant" [padding]="padding">
        <p style="margin:0;color:var(--iz-text-secondary)">Outlined with brand border.</p>
      </iz-card>
    `,
  }),
};

export const Elevated: Story = {
  args: { title: 'Elevated Card', variant: 'elevated', padding: 'md' },
  render: (args) => ({
    props: args,
    template: `
      <iz-card [title]="title" [variant]="variant" [padding]="padding">
        <p style="margin:0;color:var(--iz-text-secondary)">Shadow elevation instead of border.</p>
      </iz-card>
    `,
  }),
};

export const Clickable: Story = {
  args: { title: 'Clickable Card', variant: 'default', padding: 'md', clickable: true },
  render: (args) => ({
    props: args,
    template: `
      <iz-card [title]="title" [variant]="variant" [padding]="padding" [clickable]="clickable">
        <p style="margin:0;color:var(--iz-text-secondary)">Hover to see shadow. Focusable via keyboard.</p>
      </iz-card>
    `,
  }),
};

export const WithHeader: Story = {
  args: { variant: 'default', padding: 'md' },
  render: (args) => ({
    props: args,
    template: `
      <iz-card [variant]="variant" [padding]="padding">
        <div izCardHeader style="padding-bottom:var(--iz-spacing-3)">
          <strong>Custom Header Slot</strong>
        </div>
        <p style="margin:0;color:var(--iz-text-secondary)">Body using the header projection slot.</p>
        <div izCardFooter>
          <button style="cursor:pointer">Action</button>
        </div>
      </iz-card>
    `,
  }),
};

export const NoPadding: Story = {
  args: { title: 'No Padding Card', variant: 'default', padding: 'sm' },
  render: (args) => ({
    props: args,
    template: `
      <iz-card [title]="title" [variant]="variant" padding="sm">
        <p style="margin:0;color:var(--iz-text-secondary)">Small padding variant.</p>
      </iz-card>
    `,
  }),
};
