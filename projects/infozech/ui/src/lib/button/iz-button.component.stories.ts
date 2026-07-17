import type { Meta, StoryObj } from '@storybook/angular';
import { IzButtonComponent } from './iz-button.component';

const meta: Meta<IzButtonComponent> = {
  title: 'Buttons & Actions/Button',
  component: IzButtonComponent,
  tags: ['autodocs'],
  args: {
    label: 'Click me',
    type: 'primary',
    size: 'medium',
    disabled: false,
    loading: false,
    iconPosition: 'none',
  },
};
export default meta;
type Story = StoryObj<IzButtonComponent>;

export const Primary: Story = {};

export const Secondary: Story = { args: { type: 'secondary' } };

export const Tertiary: Story = { args: { type: 'tertiary' } };

export const Tonal: Story = { args: { type: 'tonal' } };

export const Loading: Story = { args: { loading: true } };

export const Disabled: Story = { args: { disabled: true } };

export const Small: Story = { args: { size: 'small' } };

export const Large: Story = { args: { size: 'large' } };

export const WithLeadingIcon: Story = {
  args: { iconLeading: 'plus', iconPosition: 'leading' },
};
