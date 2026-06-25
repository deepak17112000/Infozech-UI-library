import type { Meta, StoryObj } from '@storybook/angular';
import { IzSpinnerComponent } from './iz-spinner.component';

const meta: Meta<IzSpinnerComponent> = {
  title: 'Loaders & Progress/Spinner',
  component: IzSpinnerComponent,
  tags: ['autodocs'],
  args: { size: 'md', variant: 'brand', label: 'Loading...' },
};
export default meta;
type Story = StoryObj<IzSpinnerComponent>;

export const Default: Story = {};
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };
export const ExtraLarge: Story = { args: { size: 'xl' } };
export const Grey: Story = { args: { variant: 'grey' } };
export const White: Story = { render: (args) => ({ props: args, template: `<div style="background:#1a1a1a;padding:20px;display:inline-flex"><iz-spinner variant="white"></iz-spinner></div>` }) };
