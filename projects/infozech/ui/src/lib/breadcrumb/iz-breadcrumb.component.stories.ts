import type { Meta, StoryObj } from '@storybook/angular';
import { IzBreadcrumbComponent } from './iz-breadcrumb.component';

const meta: Meta<IzBreadcrumbComponent> = {
  title: 'Navigation/Breadcrumb',
  component: IzBreadcrumbComponent,
  tags: ['autodocs'],
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Products', href: '/products' },
      { label: 'Details' },
    ],
    separator: '/',
    maxVisible: 0,
  },
};
export default meta;
type Story = StoryObj<IzBreadcrumbComponent>;

export const Default: Story = {};

export const CustomSeparator: Story = {
  args: { separator: '>' },
};

export const Truncated: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Section', href: '/section' },
      { label: 'Category', href: '/section/category' },
      { label: 'Sub-category', href: '/section/category/sub' },
      { label: 'Item' },
    ],
    maxVisible: 3,
  },
};

export const ShallowPath: Story = {
  args: {
    items: [{ label: 'Home', href: '/' }, { label: 'About' }],
  },
};
