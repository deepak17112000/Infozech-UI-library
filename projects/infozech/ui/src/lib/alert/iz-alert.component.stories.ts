import type { Meta, StoryObj } from '@storybook/angular';
import { IzAlertComponent } from './iz-alert.component';

const meta: Meta<IzAlertComponent> = {
  title: 'Feedback & Overlays/Alert',
  component: IzAlertComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['info', 'success', 'warning', 'error'],
    },
    dismissed: { action: 'dismissed' },
  },
  args: {
    variant: 'info',
    title: '',
    dismissible: false,
    icon: '',
  },
};

export default meta;
type Story = StoryObj<IzAlertComponent>;

export const Info: Story = {
  args: {
    variant: 'info',
    title: 'Information',
  },
  render: (args) => ({
    props: args,
    template: `<iz-alert [variant]="variant" [title]="title" [dismissible]="dismissible" [icon]="icon">This is an informational alert message.</iz-alert>`,
  }),
};

export const Success: Story = {
  args: {
    variant: 'success',
    title: 'Success',
  },
  render: (args) => ({
    props: args,
    template: `<iz-alert [variant]="variant" [title]="title" [dismissible]="dismissible">Your changes have been saved successfully.</iz-alert>`,
  }),
};

export const Warning: Story = {
  args: {
    variant: 'warning',
    title: 'Warning',
  },
  render: (args) => ({
    props: args,
    template: `<iz-alert [variant]="variant" [title]="title" [dismissible]="dismissible">Please review before continuing.</iz-alert>`,
  }),
};

export const Error: Story = {
  args: {
    variant: 'error',
    title: 'Error',
  },
  render: (args) => ({
    props: args,
    template: `<iz-alert [variant]="variant" [title]="title" [dismissible]="dismissible">Something went wrong. Please try again.</iz-alert>`,
  }),
};

export const Dismissible: Story = {
  args: {
    variant: 'info',
    dismissible: true,
  },
  render: (args) => ({
    props: args,
    template: `<iz-alert [variant]="variant" [dismissible]="dismissible" (dismissed)="dismissed()">This alert can be dismissed.</iz-alert>`,
  }),
};

export const WithTitle: Story = {
  args: {
    variant: 'success',
    title: 'Operation Complete',
    dismissible: true,
  },
  render: (args) => ({
    props: args,
    template: `<iz-alert [variant]="variant" [title]="title" [dismissible]="dismissible" (dismissed)="dismissed()">All items were processed without errors.</iz-alert>`,
  }),
};
