import type { Meta, StoryObj } from '@storybook/angular';
import { IzStatusBannerComponent } from './iz-status-banner.component';

const meta: Meta<IzStatusBannerComponent> = {
  title: 'Feedback & Overlays/StatusBanner',
  component: IzStatusBannerComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['info', 'success', 'warning', 'error'],
    },
    dismissed: { action: 'dismissed' },
  },
  args: {
    message: 'System status message goes here.',
    variant: 'info',
    dismissible: true,
    icon: '',
  },
};

export default meta;
type Story = StoryObj<IzStatusBannerComponent>;

export const Info: Story = {
  args: {
    variant: 'info',
    message: 'A new platform update is available. Refresh to apply.',
  },
};

export const Success: Story = {
  args: {
    variant: 'success',
    message: 'All systems operational. No issues detected.',
  },
};

export const Warning: Story = {
  args: {
    variant: 'warning',
    message: 'Scheduled maintenance on Sunday 02:00–04:00 UTC. Expect brief downtime.',
  },
};

export const Error: Story = {
  args: {
    variant: 'error',
    message: 'A critical service disruption is in progress. Our team is investigating.',
  },
};

export const NotDismissible: Story = {
  args: {
    variant: 'info',
    message: 'Read-only mode is active. Contact your administrator to make changes.',
    dismissible: false,
  },
};
