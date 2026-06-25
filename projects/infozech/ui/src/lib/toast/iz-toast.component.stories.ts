import type { Meta, StoryObj } from '@storybook/angular';
import { IzToastComponent, IzToastItem } from './iz-toast.component';

const SAMPLE_TOASTS: IzToastItem[] = [
  { id: '1', variant: 'info', title: 'Update available', message: 'A new version is ready to install.' },
  { id: '2', variant: 'success', message: 'Your report was exported successfully.' },
];

const meta: Meta<IzToastComponent> = {
  title: 'Feedback & Overlays/Toast',
  component: IzToastComponent,
  tags: ['autodocs'],
  argTypes: {
    position: {
      control: 'select',
      options: ['top-right', 'top-left', 'bottom-right', 'bottom-left'],
    },
    toastDismissed: { action: 'toastDismissed' },
  },
  args: {
    position: 'top-right',
    toasts: SAMPLE_TOASTS,
  },
};

export default meta;
type Story = StoryObj<IzToastComponent>;

export const Default: Story = {
  args: {
    position: 'top-right',
    toasts: SAMPLE_TOASTS,
  },
};

export const AllVariants: Story = {
  args: {
    position: 'top-right',
    toasts: [
      { id: 'info', variant: 'info', title: 'Info', message: 'This is an info toast.' },
      { id: 'success', variant: 'success', title: 'Success', message: 'Operation completed.' },
      { id: 'warning', variant: 'warning', title: 'Warning', message: 'Please check your input.' },
      { id: 'error', variant: 'error', title: 'Error', message: 'Something went wrong.' },
    ],
  },
};

export const BottomRight: Story = {
  args: {
    position: 'bottom-right',
    toasts: SAMPLE_TOASTS,
  },
};
