import type { Meta, StoryObj } from '@storybook/angular';
import { IzSkeletonAvatarComponent } from './iz-skeleton-avatar.component';

const meta: Meta<IzSkeletonAvatarComponent> = {
  title: 'Loaders & Progress/Skeleton Avatar',
  component: IzSkeletonAvatarComponent,
  tags: ['autodocs'],
  args: { size: 'md', shape: 'circle' },
};
export default meta;
type Story = StoryObj<IzSkeletonAvatarComponent>;

export const Default: Story = {};
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };
export const Square: Story = { args: { shape: 'square' } };
