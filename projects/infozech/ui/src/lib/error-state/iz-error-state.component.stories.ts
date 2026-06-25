import type { Meta, StoryObj } from '@storybook/angular';
import { IzErrorStateComponent } from './iz-error-state.component';

const meta: Meta<IzErrorStateComponent> = {
  title: 'Layout & Structure/Error State',
  component: IzErrorStateComponent,
  tags: ['autodocs'],
  args: { variant: 'generic', showRetry: true, showHome: true },
};
export default meta;
type Story = StoryObj<IzErrorStateComponent>;

export const Generic: Story = {};
export const NotFound: Story = { args: { variant: '404' } };
export const ServerError: Story = { args: { variant: '500' } };
export const Forbidden: Story = { args: { variant: '403', showRetry: false } };
export const Offline: Story = { args: { variant: 'offline' } };
export const CustomMessage: Story = { args: { title: 'Database unavailable', message: 'The database connection timed out. Our team has been notified.' } };
