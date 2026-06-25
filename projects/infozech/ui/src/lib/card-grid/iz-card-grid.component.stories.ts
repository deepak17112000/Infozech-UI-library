import type { Meta, StoryObj } from '@storybook/angular';
import { IzCardGridComponent } from './iz-card-grid.component';

const meta: Meta<IzCardGridComponent> = {
  title: 'Layout & Structure/Card Grid',
  component: IzCardGridComponent,
  tags: ['autodocs'],
  args: { minCardWidth: '280px', gap: 'var(--iz-spacing-6)' },
};
export default meta;
type Story = StoryObj<IzCardGridComponent>;

export const AutoFill: Story = {};
export const Fixed3Columns: Story = { args: { columns: 3 } };
export const Fixed2Columns: Story = { args: { columns: 2 } };
export const SmallCards: Story = { args: { minCardWidth: '200px' } };
