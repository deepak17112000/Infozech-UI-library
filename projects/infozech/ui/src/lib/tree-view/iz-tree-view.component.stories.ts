import type { Meta, StoryObj } from '@storybook/angular';
import { IzTreeViewComponent, TreeNode } from './iz-tree-view.component';

const fileTree: TreeNode[] = [
  {
    id: 'src',
    label: 'src',
    icon: 'grid',
    children: [
      {
        id: 'components',
        label: 'components',
        icon: 'grid',
        children: [
          { id: 'button', label: 'iz-button.component.ts', icon: 'file' },
          { id: 'input', label: 'iz-input.component.ts', icon: 'file' },
        ],
      },
      { id: 'styles', label: 'tokens.css', icon: 'settings' },
    ],
  },
  {
    id: 'dist',
    label: 'dist',
    icon: 'grid',
    children: [
      { id: 'bundle', label: 'esm2022', icon: 'grid' },
    ],
  },
  { id: 'readme', label: 'README.md', icon: 'edit' },
];

const meta: Meta<IzTreeViewComponent> = {
  title: 'Data Display/Tree View',
  component: IzTreeViewComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IzTreeViewComponent>;

export const Default: Story = {
  args: {
    nodes: fileTree,
    expandedIds: [],
    selectedId: '',
  },
};

export const PartiallyExpanded: Story = {
  name: 'Partially Expanded',
  args: {
    nodes: fileTree,
    expandedIds: ['src'],
    selectedId: 'button',
  },
};

export const FullyExpanded: Story = {
  name: 'Fully Expanded',
  args: {
    nodes: fileTree,
    expandedIds: ['src', 'components', 'dist'],
    selectedId: '',
  },
};

export const WithDisabledNodes: Story = {
  name: 'With Disabled Nodes',
  args: {
    nodes: [
      { id: 'active1', label: 'Active Item' },
      { id: 'disabled1', label: 'Disabled Item', disabled: true },
      {
        id: 'parent1',
        label: 'Parent with Disabled Child',
        children: [
          { id: 'child-ok', label: 'Enabled Child' },
          { id: 'child-off', label: 'Disabled Child', disabled: true },
        ],
      },
    ],
    expandedIds: ['parent1'],
    selectedId: 'active1',
  },
};
