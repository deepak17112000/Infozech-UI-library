import type { Meta, StoryObj } from '@storybook/angular';
import { IzMegaMenuComponent, IzMegaMenuSection } from './iz-mega-menu.component';

const productSections: IzMegaMenuSection[] = [
  {
    title: 'Analytics',
    items: [
      { label: 'Dashboard', route: '/analytics', icon: 'dashboard', description: 'Real-time metrics overview' },
      { label: 'Reports', route: '/reports', icon: 'bar_chart', description: 'Exportable data reports' },
      { label: 'Forecasting', route: '/forecast', icon: 'trending_up', description: 'AI-powered predictions' },
    ],
  },
  {
    title: 'Operations',
    items: [
      { label: 'Task Manager', route: '/tasks', icon: 'task_alt', description: 'Manage team tasks' },
      { label: 'Workflows', route: '/workflows', icon: 'account_tree', description: 'Automate processes' },
      { label: 'Calendar', route: '/calendar', icon: 'calendar_month' },
    ],
  },
  {
    title: 'Configuration',
    items: [
      { label: 'Settings', route: '/settings', icon: 'settings' },
      { label: 'User Management', route: '/users', icon: 'group', description: 'Manage roles and access' },
    ],
  },
];

const simpleSections: IzMegaMenuSection[] = [
  {
    title: 'Getting Started',
    items: [
      { label: 'Introduction', route: '/docs/intro' },
      { label: 'Quick Start', route: '/docs/quickstart' },
      { label: 'Installation', route: '/docs/install' },
    ],
  },
  {
    title: 'Components',
    items: [
      { label: 'Buttons', route: '/docs/buttons' },
      { label: 'Forms', route: '/docs/forms' },
      { label: 'Tables', route: '/docs/tables' },
    ],
  },
];

const meta: Meta<IzMegaMenuComponent> = {
  title: 'Navigation/Mega Menu',
  component: IzMegaMenuComponent,
  tags: ['autodocs'],
  argTypes: {
    openOnHover: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzMegaMenuComponent>;

export const Default: Story = {
  args: {
    sections: productSections,
    openOnHover: true,
    ariaLabel: 'Products navigation',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding-bottom:320px;">
        <iz-mega-menu [sections]="sections" [openOnHover]="openOnHover" [ariaLabel]="ariaLabel">
          <button trigger style="padding:8px 20px;border:1px solid var(--iz-color-border-default);border-radius:var(--iz-radius-md);background:var(--iz-color-surface-primary);cursor:pointer;">
            Products ▾
          </button>
        </iz-mega-menu>
      </div>
    `,
  }),
};

export const ClickOnly: Story = {
  name: 'Click to Open (No Hover)',
  args: {
    sections: simpleSections,
    openOnHover: false,
    ariaLabel: 'Documentation menu',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding-bottom:220px;">
        <iz-mega-menu [sections]="sections" [openOnHover]="openOnHover">
          <button trigger style="padding:8px 20px;border:1px solid var(--iz-color-border-default);border-radius:var(--iz-radius-md);background:var(--iz-color-surface-primary);cursor:pointer;">
            Documentation ▾
          </button>
        </iz-mega-menu>
      </div>
    `,
  }),
};

export const TwoColumns: Story = {
  name: 'Two Sections',
  args: {
    sections: simpleSections,
    openOnHover: true,
    ariaLabel: 'Docs navigation',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding-bottom:200px;">
        <iz-mega-menu [sections]="sections" [openOnHover]="openOnHover">
          <button trigger style="padding:8px 20px;border:1px solid var(--iz-color-border-default);border-radius:var(--iz-radius-md);background:var(--iz-color-surface-primary);cursor:pointer;">
            Docs ▾
          </button>
        </iz-mega-menu>
      </div>
    `,
  }),
};

export const ThreeColumns: Story = {
  name: 'Three Sections (Full Products)',
  args: {
    sections: productSections,
    openOnHover: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding-bottom:320px;">
        <iz-mega-menu [sections]="sections" [openOnHover]="openOnHover">
          <button trigger style="padding:8px 20px;background:var(--iz-color-primary-500);color:var(--iz-color-text-on-primary);border:none;border-radius:var(--iz-radius-md);cursor:pointer;font-weight:600;">
            All Products ▾
          </button>
        </iz-mega-menu>
      </div>
    `,
  }),
};
