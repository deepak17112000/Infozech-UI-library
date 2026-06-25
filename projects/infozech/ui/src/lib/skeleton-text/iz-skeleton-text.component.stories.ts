import type { Meta, StoryObj } from '@storybook/angular';
import { IzSkeletonTextComponent } from './iz-skeleton-text.component';

const meta: Meta<IzSkeletonTextComponent> = {
  title: 'Loaders & Progress/Skeleton Text',
  component: IzSkeletonTextComponent,
  tags: ['autodocs'],
  args: { lineCount: 3, lineHeight: '14px', lastLineWidth: '70%' },
};
export default meta;
type Story = StoryObj<IzSkeletonTextComponent>;

export const Default: Story = {};
export const SingleLine: Story = { args: { lineCount: 1, lastLineWidth: '100%' } };
export const FiveLines: Story = { args: { lineCount: 5 } };
export const Tall: Story = { args: { lineHeight: '20px', lineCount: 2 } };
