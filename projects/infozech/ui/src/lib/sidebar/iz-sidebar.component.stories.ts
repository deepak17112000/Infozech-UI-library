import type { Meta, StoryObj } from '@storybook/angular';
import { IzSidebarComponent } from './iz-sidebar.component';

const meta: Meta<IzSidebarComponent> = {
  title: 'Navigation/Sidebar',
  component: IzSidebarComponent,
  tags: ['autodocs'],
  argTypes: {
    collapsed: { control: 'boolean' },
    width: { control: 'text' },
    collapsedWidth: { control: 'text' },
    collapsedChange: { action: 'collapsedChange' },
  },
};

export default meta;
type Story = StoryObj<IzSidebarComponent>;

const navItemsTemplate = `
  <div style="display: flex; flex-direction: column; gap: 4px;">
    <a href="#" style="padding: 10px 12px; border-radius: 6px; text-decoration: none; color: inherit; display: flex; align-items: center; gap: 12px; font-size: 14px;">
      <span>🏠</span><span>Home</span>
    </a>
    <a href="#" style="padding: 10px 12px; border-radius: 6px; text-decoration: none; color: inherit; display: flex; align-items: center; gap: 12px; font-size: 14px;">
      <span>📊</span><span>Dashboard</span>
    </a>
    <a href="#" style="padding: 10px 12px; border-radius: 6px; text-decoration: none; color: inherit; display: flex; align-items: center; gap: 12px; font-size: 14px;">
      <span>👥</span><span>Users</span>
    </a>
    <a href="#" style="padding: 10px 12px; border-radius: 6px; text-decoration: none; color: inherit; display: flex; align-items: center; gap: 12px; font-size: 14px;">
      <span>⚙️</span><span>Settings</span>
    </a>
  </div>
`;

export const Default: Story = {
  args: {
    collapsed: false,
    width: '240px',
    collapsedWidth: '64px',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="height: 400px; display: flex;">
        <iz-sidebar [collapsed]="collapsed" [width]="width" [collapsedWidth]="collapsedWidth"
          (collapsedChange)="collapsedChange($event)">
          ${navItemsTemplate}
        </iz-sidebar>
        <main style="flex: 1; padding: 24px; background: #f9fafb;">
          Main content area
        </main>
      </div>
    `,
  }),
};

export const Collapsed: Story = {
  args: {
    collapsed: true,
    width: '240px',
    collapsedWidth: '64px',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="height: 400px; display: flex;">
        <iz-sidebar [collapsed]="collapsed" [width]="width" [collapsedWidth]="collapsedWidth"
          (collapsedChange)="collapsedChange($event)">
          ${navItemsTemplate}
        </iz-sidebar>
        <main style="flex: 1; padding: 24px; background: #f9fafb;">
          Main content area
        </main>
      </div>
    `,
  }),
};

export const CustomWidth: Story = {
  args: {
    collapsed: false,
    width: '320px',
    collapsedWidth: '80px',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="height: 400px; display: flex;">
        <iz-sidebar [collapsed]="collapsed" [width]="width" [collapsedWidth]="collapsedWidth"
          (collapsedChange)="collapsedChange($event)">
          ${navItemsTemplate}
        </iz-sidebar>
        <main style="flex: 1; padding: 24px; background: #f9fafb;">
          Main content area
        </main>
      </div>
    `,
  }),
};
