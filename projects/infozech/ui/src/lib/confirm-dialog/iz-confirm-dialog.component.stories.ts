import type { Meta, StoryObj } from '@storybook/angular';
import { IzConfirmDialogComponent } from './iz-confirm-dialog.component';

const meta: Meta<IzConfirmDialogComponent> = {
  title: 'Feedback & Overlays/ConfirmDialog',
  component: IzConfirmDialogComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'danger'],
    },
    confirmed: { action: 'confirmed' },
    cancelled: { action: 'cancelled' },
  },
  args: {
    open: true,
    title: 'Confirm action',
    message: 'Are you sure you want to proceed?',
    confirmLabel: 'Confirm',
    cancelLabel: 'Cancel',
    variant: 'default',
  },
};

export default meta;
type Story = StoryObj<IzConfirmDialogComponent>;

export const Default: Story = {
  args: {
    open: true,
    title: 'Confirm action',
    message: 'Are you sure you want to proceed with this action?',
    variant: 'default',
  },
};

export const Danger: Story = {
  args: {
    open: true,
    title: 'Delete record',
    message: 'This action is permanent and cannot be undone.',
    confirmLabel: 'Delete',
    variant: 'danger',
  },
};

export const CustomLabels: Story = {
  args: {
    open: true,
    title: 'Leave page?',
    message: 'You have unsaved changes. If you leave, your changes will be lost.',
    confirmLabel: 'Leave',
    cancelLabel: 'Stay',
    variant: 'default',
  },
};
