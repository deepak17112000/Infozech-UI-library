import type { Meta, StoryObj } from '@storybook/angular';
import { IzLinkButtonComponent } from './iz-link-button.component';

const meta: Meta<IzLinkButtonComponent> = {
  title: 'Buttons & Actions/Link Button',
  component: IzLinkButtonComponent,
  tags: ['autodocs'],
  args: { size: 'md' },
};
export default meta;
type Story = StoryObj<IzLinkButtonComponent>;

export const Default: Story = { args: { } };
export const AsAnchor: Story = { args: { href: 'https://infozech.com' } };
export const OpenNewTab: Story = { args: { href: 'https://infozech.com', target: '_blank' } };
export const WithLeadingIcon: Story = { args: { iconLeading: 'arrow-left' } };
export const WithTrailingIcon: Story = { args: { iconTrailing: 'arrow-right' } };
export const Disabled: Story = { args: { disabled: true } };
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };
