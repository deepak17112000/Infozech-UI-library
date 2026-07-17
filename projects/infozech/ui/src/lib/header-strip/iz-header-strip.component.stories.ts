import type { Meta, StoryObj } from '@storybook/angular';
import { IzHeaderStripComponent } from './iz-header-strip.component';

const meta: Meta<IzHeaderStripComponent> = {
  title: 'Navigation/Header Strip',
  component: IzHeaderStripComponent,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    subtitle: { control: 'text' },
    sticky: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzHeaderStripComponent>;

export const Default: Story = {
  args: {
    title: 'Page Title',
    subtitle: '',
    sticky: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <iz-header-strip [title]="title" [subtitle]="subtitle" [sticky]="sticky">
        <button izActions style="padding: 8px 16px; cursor: pointer;">Action</button>
      </iz-header-strip>
    `,
  }),
};

export const Sticky: Story = {
  args: {
    title: 'Sticky Header',
    subtitle: '',
    sticky: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <iz-header-strip [title]="title" [subtitle]="subtitle" [sticky]="sticky">
        <button izActions style="padding: 8px 16px; cursor: pointer;">Action</button>
      </iz-header-strip>
      <div style="height: 600px; padding: 16px;">Scroll down to see the sticky header</div>
    `,
  }),
};

export const WithSubtitle: Story = {
  args: {
    title: 'Dashboard',
    subtitle: 'View and manage your analytics',
    sticky: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <iz-header-strip [title]="title" [subtitle]="subtitle" [sticky]="sticky">
        <nav izBreadcrumb style="font-size: 14px; color: #666;">Home / Dashboard</nav>
        <button izActions style="padding: 8px 16px; cursor: pointer;">Export</button>
        <button izActions style="padding: 8px 16px; cursor: pointer;">Settings</button>
      </iz-header-strip>
    `,
  }),
};

export const WithBreadcrumb: Story = {
  args: {
    title: 'User Management',
    subtitle: 'Manage team members and permissions',
    sticky: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <iz-header-strip [title]="title" [subtitle]="subtitle" [sticky]="sticky">
        <nav izBreadcrumb aria-label="Breadcrumb" style="font-size: 13px; color: #888;">
          <span>Home</span> / <span>Admin</span> / <span>Users</span>
        </nav>
        <button izActions style="padding: 8px 16px; cursor: pointer; background: var(--iz-brand-primary, #3b82f6); color: white; border: none; border-radius: 4px;">
          + Invite User
        </button>
      </iz-header-strip>
    `,
  }),
};

/** Full Figma "details at a glance" variant — icon tile, key→value meta chips + tabs. */
export const DetailsAtAGlance: Story = {
  args: {
    title: 'Monitoring Device Power Supply Problem',
    icon: 'settings',
    meta: [
      { label: 'Ticket ID', value: 'TT12443436' },
      { label: 'Severity', value: 'Critical', badge: 'error' },
      { label: 'State', value: 'Outage', badge: 'error' },
      { label: 'Status', value: 'Resolved', badge: 'primary' },
      { label: 'Region', value: 'SR123' },
      { label: 'City', value: 'Riyadh' },
    ],
    tabs: [
      { label: 'Overview', value: 'overview' },
      { label: 'Site Info', value: 'site' },
      { label: 'Payments', value: 'payments' },
      { label: 'Documents', value: 'docs' },
      { label: 'Incidents', value: 'incidents' },
    ],
    activeTab: 'overview',
  },
  render: (args) => ({
    props: args,
    template: `
      <iz-header-strip [title]="title" [icon]="icon" [meta]="meta" [tabs]="tabs" [activeTab]="activeTab">
        <button izActions style="padding:8px 16px;cursor:pointer;border:1px solid #d0d5dd;border-radius:6px;background:#fff;">Close Ticket</button>
      </iz-header-strip>
    `,
  }),
};
