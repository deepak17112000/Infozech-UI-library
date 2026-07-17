import type { Meta, StoryObj } from '@storybook/angular';
import { IzEmptyStateComponent } from './iz-empty-state.component';

const meta: Meta<IzEmptyStateComponent> = {
  title: 'Layout & Structure/Empty State',
  component: IzEmptyStateComponent,
  tags: ['autodocs'],
  args: { title: 'No results found', description: 'Try adjusting your search or filter to find what you\'re looking for.', icon: 'search' },
};
export default meta;
type Story = StoryObj<IzEmptyStateComponent>;

export const Default: Story = {};
export const WithAction: Story = { args: { actionLabel: 'Add your first item', title: 'No items yet', description: 'Get started by creating your first item.' } };
export const Compact: Story = { args: { compact: true, icon: 'file', title: 'Empty list', description: 'Nothing to show here.' } };
export const NoIcon: Story = { args: { icon: '' } };
