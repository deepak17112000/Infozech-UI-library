import type { Meta, StoryObj } from '@storybook/angular';
import { IzSkeletonCardComponent } from './iz-skeleton-card.component';

const meta: Meta<IzSkeletonCardComponent> = {
  title: 'Loaders & Progress/Skeleton Card',
  component: IzSkeletonCardComponent,
  tags: ['autodocs'],
  args: { showMedia: true, showAvatar: false, showActions: true },
};
export default meta;
type Story = StoryObj<IzSkeletonCardComponent>;

export const Default: Story = {};
export const WithAvatar: Story = { args: { showAvatar: true, showMedia: false } };
export const NoMedia: Story = { args: { showMedia: false } };
export const NoActions: Story = { args: { showActions: false } };
