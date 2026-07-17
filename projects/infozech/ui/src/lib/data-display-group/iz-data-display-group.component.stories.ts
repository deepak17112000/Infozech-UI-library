import type { Meta, StoryObj } from '@storybook/angular';
import { IzDataDisplayGroupComponent, IzDataItem } from './iz-data-display-group.component';

const meta: Meta<IzDataDisplayGroupComponent> = {
  title: 'Data Display/Data Display Group',
  component: IzDataDisplayGroupComponent,
  tags: ['autodocs'],
  argTypes: {
    layout: { control: 'select', options: ['grid', 'list'] },
    columns: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<IzDataDisplayGroupComponent>;

const sampleItems: IzDataItem[] = [
  { label: 'Full Name', value: 'Deepak Sethi' },
  { label: 'Email', value: 'deepak.sethi@infozech.com' },
  { label: 'Department', value: 'Engineering', icon: 'settings' },
  { label: 'Status', value: 'Active', badge: 'Verified' },
];

export const Default: Story = {
  args: {
    items: sampleItems,
    columns: 2,
    layout: 'grid',
  },
};

export const List: Story = {
  args: {
    items: sampleItems,
    columns: 2,
    layout: 'list',
  },
};

export const ThreeColumns: Story = {
  args: {
    items: [
      { label: 'Project', value: 'Design System' },
      { label: 'Version', value: 'v1.0.0', badge: 'Stable' },
      { label: 'Angular', value: '19.x', icon: 'grid' },
      { label: 'Components', value: 91 },
      { label: 'License', value: 'Private' },
      { label: 'Maintainer', value: 'Infozech' },
    ],
    columns: 3,
    layout: 'grid',
  },
};
