import type { Meta, StoryObj } from '@storybook/angular';
import { IzSkeletonTableComponent } from './iz-skeleton-table.component';

const meta: Meta<IzSkeletonTableComponent> = {
  title: 'Loaders & Progress/Skeleton Table',
  component: IzSkeletonTableComponent,
  tags: ['autodocs'],
  args: { rows: 5, columns: 4 },
};
export default meta;
type Story = StoryObj<IzSkeletonTableComponent>;

export const Default: Story = {};
export const ThreeColumns: Story = { args: { columns: 3, rows: 3 } };
export const ManyRows: Story = { args: { rows: 10, columns: 5 } };
