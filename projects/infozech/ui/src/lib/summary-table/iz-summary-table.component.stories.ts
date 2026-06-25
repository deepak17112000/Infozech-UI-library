import type { Meta, StoryObj } from '@storybook/angular';
import { IzSummaryTableComponent, IzSummaryColumn } from './iz-summary-table.component';

const COLUMNS: IzSummaryColumn[] = [
  { key: 'product', label: 'Product', summaryLabel: 'Totals' },
  { key: 'units', label: 'Units Sold', align: 'right', summaryType: 'sum' },
  { key: 'revenue', label: 'Revenue ($)', align: 'right', summaryType: 'sum' },
  { key: 'avg_price', label: 'Avg Price ($)', align: 'right', summaryType: 'avg' },
  { key: 'region', label: 'Region Count', align: 'right', summaryType: 'count' },
];

const ROWS: Record<string, unknown>[] = [
  { product: 'Widget Pro', units: 320, revenue: 32000, avg_price: 100, region: 1 },
  { product: 'Widget Lite', units: 540, revenue: 27000, avg_price: 50, region: 1 },
  { product: 'Widget Max', units: 180, revenue: 54000, avg_price: 300, region: 1 },
  { product: 'Widget Air', units: 720, revenue: 36000, avg_price: 50, region: 1 },
];

const meta: Meta<IzSummaryTableComponent> = {
  title: 'Tables & Grids/Summary Table',
  component: IzSummaryTableComponent,
  tags: ['autodocs'],
  argTypes: {
    showSummary: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzSummaryTableComponent>;

export const Default: Story = {
  args: {
    columns: COLUMNS,
    rows: ROWS,
    showSummary: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'The tfoot row automatically computes sum for Units and Revenue, average for Avg Price, and count for Region Count.',
      },
    },
  },
};

export const NoSummary: Story = {
  name: 'Summary Hidden',
  args: {
    columns: COLUMNS,
    rows: ROWS,
    showSummary: false,
  },
};

export const Empty: Story = {
  args: {
    columns: COLUMNS,
    rows: [],
    showSummary: true,
  },
};
