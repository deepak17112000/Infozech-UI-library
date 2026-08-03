import type { Meta, StoryObj } from '@storybook/angular';
import { IzSidebarComponent, IzSidebarItem } from './iz-sidebar.component';

const meta: Meta<IzSidebarComponent> = {
  title: 'Navigation/Sidebar',
  component: IzSidebarComponent,
  tags: ['autodocs'],
  argTypes: {
    collapsed: { control: 'boolean' },
    width: { control: 'text' },
    collapsedWidth: { control: 'text' },
    activeId: { control: 'text' },
    itemSelect: { action: 'itemSelect' },
  },
};

export default meta;
type Story = StoryObj<IzSidebarComponent>;

const items: IzSidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'requests', label: 'Requests', icon: 'requests', badge: 3 },
  { id: 'sites', label: 'Sites', icon: 'sites' },
  { id: 'landlords', label: 'Landlord Mgmt', icon: 'landlords' },
  { id: 'properties', label: 'Properties', icon: 'properties' },
  { id: 'tickets', label: 'Trouble Tickets', icon: 'tickets' },
  { id: 'reports', label: 'Reports', icon: 'reports' },
  { id: 'config', label: 'Configuration', icon: 'config' },
];

const render = (args: Partial<IzSidebarComponent>) => ({
  props: { ...args, items },
  template: `
    <div style="height: 640px; display: flex;">
      <iz-sidebar [items]="items" [activeId]="activeId" [collapsed]="collapsed"
        [width]="width" [collapsedWidth]="collapsedWidth" (itemSelect)="itemSelect($event)">
        <span sidebarLogo style="font-weight:800;color:var(--iz-brand-primary)">IZ</span>
      </iz-sidebar>
      <main style="flex: 1; padding: 24px; background: var(--iz-bg-secondary);">Main content area</main>
    </div>
  `,
});

export const Extended: Story = {
  args: { activeId: 'dashboard', collapsed: false, width: '80px', collapsedWidth: '56px' },
  render,
};

export const Collapsed: Story = {
  args: { activeId: 'dashboard', collapsed: true, width: '80px', collapsedWidth: '56px' },
  render,
};
