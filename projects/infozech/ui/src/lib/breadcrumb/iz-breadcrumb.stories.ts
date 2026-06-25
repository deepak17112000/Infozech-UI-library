import type { Meta, StoryObj } from '@storybook/angular';
import { RouterTestingModule } from '@angular/router/testing';
import { IzBreadcrumbComponent } from './iz-breadcrumb.component';

const meta: Meta<IzBreadcrumbComponent> = {
  title:     'Navigation/Breadcrumb',
  component: IzBreadcrumbComponent,
  tags:      ['autodocs'],
  decorators: [
    (story: () => unknown) => ({
      ...(story as () => Record<string, unknown>)(),
      moduleMetadata: { imports: [RouterTestingModule] },
    }),
  ],
  argTypes: {
    separator:  { control: 'text' },
    maxVisible: { control: { type: 'number', min: 0 } },
  },
};
export default meta;
type Story = StoryObj<IzBreadcrumbComponent>;

export const Default: Story = {
  args: {
    separator: '/',
    maxVisible: 0,
    items: [
      { label: 'Home', route: '/' },
      { label: 'Products', route: '/products' },
      { label: 'Categories', route: '/products/categories' },
      { label: 'Electronics' },
    ],
  },
};

export const WithCollapse: Story = {
  args: {
    separator: '/',
    maxVisible: 3,
    items: [
      { label: 'Home', route: '/' },
      { label: 'Products', route: '/products' },
      { label: 'Categories', route: '/products/categories' },
      { label: 'Electronics', route: '/products/categories/electronics' },
      { label: 'Laptops', route: '/products/categories/electronics/laptops' },
      { label: 'Gaming Laptop' },
    ],
  },
};

export const CustomSeparator: Story = {
  args: {
    separator: '>',
    maxVisible: 0,
    items: [
      { label: 'Dashboard', route: '/' },
      { label: 'Settings', route: '/settings' },
      { label: 'Profile' },
    ],
  },
};

export const SingleItem: Story = {
  args: {
    separator: '/',
    maxVisible: 0,
    items: [{ label: 'Dashboard' }],
  },
};
