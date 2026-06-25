import type { Meta, StoryObj } from '@storybook/angular';
import { IzButtonComponent } from './iz-button.component';

const meta: Meta<IzButtonComponent> = {
  title:     'Buttons & Actions/Button',
  component: IzButtonComponent,
  tags:      ['autodocs'],
  argTypes: {
    type:  { control: 'select', options: ['primary', 'secondary', 'tertiary', 'tonal'] },
    size:  { control: 'select', options: ['xx-small', 'x-small', 'small', 'medium', 'large'] },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    loading:  { control: 'boolean' },
  },
};
export default meta;
type Story = StoryObj<IzButtonComponent>;

export const Primary: Story = {
  args: { type: 'primary', size: 'medium', label: 'Button' },
};

export const Secondary: Story = {
  args: { type: 'secondary', size: 'medium', label: 'Button' },
};

export const Tertiary: Story = {
  args: { type: 'tertiary', size: 'medium', label: 'Button' },
};

export const Tonal: Story = {
  args: { type: 'tonal', size: 'medium', label: 'Button' },
};

export const Disabled: Story = {
  args: { type: 'primary', size: 'medium', label: 'Disabled', disabled: true },
};

export const Loading: Story = {
  args: { type: 'primary', size: 'medium', label: 'Saving...', loading: true },
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <iz-button type="primary" size="xx-small" label="XX-Small" />
        <iz-button type="primary" size="x-small"  label="X-Small"  />
        <iz-button type="primary" size="small"     label="Small"    />
        <iz-button type="primary" size="medium"    label="Medium"   />
        <iz-button type="primary" size="large"     label="Large"    />
      </div>
    `,
    moduleMetadata: { imports: [IzButtonComponent] },
  }),
};
