import type { Meta, StoryObj } from '@storybook/angular';
import { IzPaginationComponent } from './iz-pagination.component';

const meta: Meta<IzPaginationComponent> = {
  title: 'Navigation/Pagination',
  component: IzPaginationComponent,
  tags: ['autodocs'],
  argTypes: {
    page: { control: { type: 'number', min: 1 } },
    pageSize: { control: { type: 'number', min: 1 } },
    total: { control: { type: 'number', min: 0 } },
    pageChange: { action: 'pageChange' },
    pageSizeChange: { action: 'pageSizeChange' },
  },
};

export default meta;
type Story = StoryObj<IzPaginationComponent>;

export const Default: Story = {
  args: {
    page: 1,
    pageSize: 10,
    total: 100,
    pageSizeOptions: [10, 20, 50],
  },
};

export const ManyPages: Story = {
  name: 'Many Pages',
  args: {
    page: 15,
    pageSize: 10,
    total: 1000,
    pageSizeOptions: [10, 20, 50, 100],
  },
};

export const SmallDataset: Story = {
  name: 'Small Dataset',
  args: {
    page: 1,
    pageSize: 10,
    total: 5,
    pageSizeOptions: [10, 20, 50],
  },
};

export const MiddlePage: Story = {
  name: 'Middle Page',
  args: {
    page: 5,
    pageSize: 10,
    total: 100,
    pageSizeOptions: [10, 20, 50],
  },
};

export const LastPage: Story = {
  name: 'Last Page',
  args: {
    page: 10,
    pageSize: 10,
    total: 100,
    pageSizeOptions: [10, 20, 50],
  },
};

export const NoData: Story = {
  name: 'No Data',
  args: {
    page: 1,
    pageSize: 10,
    total: 0,
    pageSizeOptions: [10, 20, 50],
  },
};
