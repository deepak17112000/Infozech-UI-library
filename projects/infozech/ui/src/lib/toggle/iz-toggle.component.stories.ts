import type { Meta, StoryObj } from '@storybook/angular';
import { IzToggleComponent } from './iz-toggle.component';

const meta: Meta<IzToggleComponent> = {
  title: 'Forms & Inputs/Toggle',
  component: IzToggleComponent,
  tags: ['autodocs'],
  args: { label: 'Enable notifications', size: 'md' },
};
export default meta;
type Story = StoryObj<IzToggleComponent>;

export const Default: Story = {};
export const Checked: Story = { args: { checked: true } };
export const Small: Story = { args: { size: 'sm', label: 'Small toggle' } };
export const Disabled: Story = { args: { disabled: true, label: 'Disabled' } };
export const DisabledChecked: Story = { args: { disabled: true, checked: true, label: 'Disabled checked' } };
export const NoLabel: Story = { args: { label: '' } };
