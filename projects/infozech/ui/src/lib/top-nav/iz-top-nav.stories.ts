import type { Meta, StoryObj } from '@storybook/angular';
import { provideRouter } from '@angular/router';
import { applicationConfig } from '@storybook/angular';
import { IzTopNavComponent, TopNavBrand, TopNavItem, TopNavUser } from './iz-top-nav.component';

const sampleBrand: TopNavBrand = {
  logo: 'https://placehold.co/120x32/0057FF/ffffff?text=Infozech',
  name: 'Infozech',
};

const sampleItems: TopNavItem[] = [
  { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
  { label: 'Analytics', route: '/analytics', icon: 'bar_chart' },
  { label: 'Alerts', route: '/alerts', icon: 'notifications', badge: '3' },
  { label: 'Settings', route: '/settings', icon: 'settings' },
];

const sampleUser: TopNavUser = {
  name: 'Deepak Sethi',
  email: 'deepak.sethi@infozech.com',
  avatar: 'https://placehold.co/32x32/0057FF/ffffff?text=DS',
};

const meta: Meta<IzTopNavComponent> = {
  title: 'Navigation/TopNav',
  component: IzTopNavComponent,
  tags: ['autodocs'],
  decorators: [
    applicationConfig({
      providers: [provideRouter([])],
    }),
  ],
  argTypes: {
    brand: { control: 'object' },
    items: { control: 'object' },
    user: { control: 'object' },
    elevated: { control: 'boolean' },
  },
};
export default meta;
type Story = StoryObj<IzTopNavComponent>;

export const Default: Story = {
  args: {
    brand: sampleBrand,
    items: sampleItems,
    user: sampleUser,
    elevated: true,
  },
};

export const Minimal: Story = {
  name: 'Minimal (no brand, no user)',
  args: {
    brand: null,
    items: [
      { label: 'Home', route: '/' },
      { label: 'About', route: '/about' },
    ],
    user: null,
    elevated: false,
  },
};

export const BrandOnly: Story = {
  name: 'Brand only (no items, no user)',
  args: {
    brand: sampleBrand,
    items: [],
    user: null,
    elevated: true,
  },
};

export const InitialsAvatar: Story = {
  name: 'User with initials avatar',
  args: {
    brand: sampleBrand,
    items: sampleItems,
    user: {
      name: 'Priya Kapoor',
      email: 'priya.kapoor@infozech.com',
    },
    elevated: true,
  },
};

export const WithBadges: Story = {
  name: 'Nav items with notification badges',
  args: {
    brand: sampleBrand,
    items: [
      { label: 'Inbox', route: '/inbox', badge: '12' },
      { label: 'Tasks', route: '/tasks', badge: '4' },
      { label: 'Reports', route: '/reports' },
    ],
    user: sampleUser,
    elevated: true,
  },
};
