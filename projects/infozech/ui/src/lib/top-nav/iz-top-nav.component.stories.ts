import type { Meta, StoryObj } from '@storybook/angular';
import { IzTopNavComponent } from './iz-top-nav.component';

const BRAND = { logo: '', name: 'Infozech' };
const ITEMS = [
  { label: 'Dashboard', route: '/dashboard' },
  { label: 'Projects', route: '/projects', badge: '3' },
  { label: 'Reports', route: '/reports' },
];
const USER = { name: 'Deepak Sethi', email: 'deepak@infozech.com' };

const meta: Meta<IzTopNavComponent> = {
  title: 'Navigation/Top Nav',
  component: IzTopNavComponent,
  tags: ['autodocs'],
  args: { brand: BRAND, items: ITEMS, user: USER, elevated: true },
};
export default meta;
type Story = StoryObj<IzTopNavComponent>;

export const Default: Story = {};

export const NoUser: Story = { args: { user: null } };

export const NoBrand: Story = { args: { brand: null } };

export const Flat: Story = { args: { elevated: false } };
