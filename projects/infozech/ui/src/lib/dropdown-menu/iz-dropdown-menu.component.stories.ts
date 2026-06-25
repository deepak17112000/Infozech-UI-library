import type { Meta, StoryObj } from '@storybook/angular';
import { IzDropdownMenuComponent, IzDropdownMenuItem } from './iz-dropdown-menu.component';

const defaultActions: IzDropdownMenuItem[] = [
  { label: 'Edit', icon: 'edit', fn: () => console.log('Edit clicked') },
  { label: 'Duplicate', icon: 'content_copy', fn: () => console.log('Duplicate clicked') },
  { label: 'Export', icon: 'download', shortcut: 'Ctrl+E', fn: () => console.log('Export clicked') },
  { label: 'Delete', icon: 'delete', divider: true, fn: () => console.log('Delete clicked') },
];

const withDisabledActions: IzDropdownMenuItem[] = [
  { label: 'View Details', fn: () => console.log('View') },
  { label: 'Edit', fn: () => console.log('Edit') },
  { label: 'Archive', disabled: true, fn: () => {} },
  { label: 'Delete', disabled: true, divider: true, fn: () => {} },
];

const meta: Meta<IzDropdownMenuComponent> = {
  title: 'Navigation/Dropdown Menu',
  component: IzDropdownMenuComponent,
  tags: ['autodocs'],
  argTypes: {
    open: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzDropdownMenuComponent>;

export const Default: Story = {
  args: {
    items: defaultActions,
    open: false,
    ariaLabel: 'Row actions menu',
  },
  render: (args) => ({
    props: args,
    template: `
      <iz-dropdown-menu [items]="items" [(open)]="open" [ariaLabel]="ariaLabel">
        <button trigger style="padding:8px 16px;border:1px solid var(--iz-color-border-default);border-radius:var(--iz-radius-md);background:var(--iz-color-surface-primary);cursor:pointer;">
          Actions ▾
        </button>
      </iz-dropdown-menu>
    `,
  }),
};

export const OpenByDefault: Story = {
  name: 'Open by Default',
  args: {
    items: defaultActions,
    open: true,
    ariaLabel: 'Options',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding-bottom:220px;">
        <iz-dropdown-menu [items]="items" [open]="open" [ariaLabel]="ariaLabel">
          <button trigger style="padding:8px 16px;border:1px solid var(--iz-color-border-default);border-radius:var(--iz-radius-md);background:var(--iz-color-surface-primary);cursor:pointer;">
            Options ▾
          </button>
        </iz-dropdown-menu>
      </div>
    `,
  }),
};

export const WithDisabledItems: Story = {
  name: 'With Disabled Items',
  args: {
    items: withDisabledActions,
    open: true,
    ariaLabel: 'Document actions',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding-bottom:180px;">
        <iz-dropdown-menu [items]="items" [open]="open" [ariaLabel]="ariaLabel">
          <button trigger style="padding:8px 16px;border:1px solid var(--iz-color-border-default);border-radius:var(--iz-radius-md);background:var(--iz-color-surface-primary);cursor:pointer;">
            More ▾
          </button>
        </iz-dropdown-menu>
      </div>
    `,
  }),
};

export const IconButtonTrigger: Story = {
  name: 'Icon Button Trigger',
  args: {
    items: defaultActions,
    open: false,
    ariaLabel: 'More options',
  },
  render: (args) => ({
    props: args,
    template: `
      <iz-dropdown-menu [items]="items" [open]="open">
        <button trigger aria-label="More options" style="width:36px;height:36px;border:1px solid var(--iz-color-border-default);border-radius:var(--iz-radius-full);background:var(--iz-color-surface-primary);cursor:pointer;font-size:18px;">
          ⋮
        </button>
      </iz-dropdown-menu>
    `,
  }),
};
