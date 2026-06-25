import type { Meta, StoryObj } from '@storybook/angular';
import { IzAvatarGroupComponent, AvatarItem } from './iz-avatar-group.component';

const avatars: AvatarItem[] = [
  { name: 'Deepak Sethi', src: 'https://i.pravatar.cc/80?u=deepak' },
  { name: 'Priya Sharma', src: 'https://i.pravatar.cc/80?u=priya' },
  { name: 'Rahul Gupta' },
  { name: 'Anita Desai', color: 'var(--iz-color-teal-500)' },
  { name: 'Vikram Nair' },
  { name: 'Sneha Patel' },
  { name: 'Arjun Mehta' },
];

const meta: Meta<IzAvatarGroupComponent> = {
  title: 'Data Display/Avatar Group',
  component: IzAvatarGroupComponent,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg'] },
    max: { control: { type: 'number', min: 1, max: 10 } },
  },
};

export default meta;
type Story = StoryObj<IzAvatarGroupComponent>;

export const Default: Story = {
  args: {
    avatars: avatars,
    max: 5,
    size: 'md',
  },
};

export const SmallSize: Story = {
  name: 'Small (sm)',
  args: {
    avatars: avatars,
    max: 4,
    size: 'sm',
  },
};

export const LargeSize: Story = {
  name: 'Large (lg)',
  args: {
    avatars: avatars.slice(0, 4),
    max: 3,
    size: 'lg',
  },
};

export const InitialsOnly: Story = {
  name: 'Initials Only (No Images)',
  args: {
    avatars: [
      { name: 'Deepak Sethi' },
      { name: 'Priya Sharma' },
      { name: 'Rahul Gupta' },
      { name: 'Anita Desai' },
      { name: 'Vikram Nair' },
    ],
    max: 4,
    size: 'md',
  },
};
