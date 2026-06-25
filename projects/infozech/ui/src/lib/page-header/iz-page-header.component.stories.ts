import type { Meta, StoryObj } from '@storybook/angular';
import { IzPageHeaderComponent } from './iz-page-header.component';

const meta: Meta<IzPageHeaderComponent> = {
  title: 'Layout & Structure/Page Header',
  component: IzPageHeaderComponent,
  tags: ['autodocs'],
  args: { title: 'Dashboard', subtitle: 'Overview of key metrics', bordered: true },
};
export default meta;
type Story = StoryObj<IzPageHeaderComponent>;

export const Default: Story = {};
export const WithEyebrow: Story = { args: { eyebrow: 'Analytics', title: 'Revenue Report' } };
export const WithBackNavigation: Story = { args: { backLabel: 'All Projects', title: 'Project Alpha' } };
export const NoBorder: Story = { args: { bordered: false } };
export const Minimal: Story = { args: { title: 'Users', subtitle: '' } };
