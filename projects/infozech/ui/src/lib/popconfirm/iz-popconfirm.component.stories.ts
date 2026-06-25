import type { Meta, StoryObj } from '@storybook/angular';
import { IzPopconfirmComponent } from './iz-popconfirm.component';

const meta: Meta<IzPopconfirmComponent> = {
  title: 'Feedback & Overlays/Popconfirm',
  component: IzPopconfirmComponent,
  tags: ['autodocs'],
  argTypes: {
    placement: {
      control: 'select',
      options: ['top', 'bottom'],
    },
    confirmed: { action: 'confirmed' },
    cancelled: { action: 'cancelled' },
    openChange: { action: 'openChange' },
  },
  args: {
    message: 'Are you sure?',
    confirmLabel: 'Yes',
    cancelLabel: 'No',
    open: true,
    placement: 'bottom',
  },
};

export default meta;
type Story = StoryObj<IzPopconfirmComponent>;

export const Default: Story = {
  args: {
    open: true,
    placement: 'bottom',
    message: 'Are you sure you want to proceed?',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding: 80px; display: flex; justify-content: center;">
        <iz-popconfirm
          [message]="message"
          [confirmLabel]="confirmLabel"
          [cancelLabel]="cancelLabel"
          [open]="open"
          [placement]="placement"
          (confirmed)="confirmed()"
          (cancelled)="cancelled()"
          (openChange)="openChange($event)"
        >
          <button style="padding:8px 16px;border:1px solid #ccc;border-radius:4px;cursor:pointer">Delete</button>
        </iz-popconfirm>
      </div>
    `,
  }),
};

export const PlacementTop: Story = {
  args: {
    open: true,
    placement: 'top',
    message: 'Remove this record?',
    confirmLabel: 'Remove',
    cancelLabel: 'Cancel',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding: 120px; display: flex; justify-content: center;">
        <iz-popconfirm
          [message]="message"
          [confirmLabel]="confirmLabel"
          [cancelLabel]="cancelLabel"
          [open]="open"
          [placement]="placement"
          (confirmed)="confirmed()"
          (cancelled)="cancelled()"
        >
          <button style="padding:8px 16px;border:1px solid #ccc;border-radius:4px;cursor:pointer">Remove</button>
        </iz-popconfirm>
      </div>
    `,
  }),
};
