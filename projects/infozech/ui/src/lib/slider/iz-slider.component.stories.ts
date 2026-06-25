import type { Meta, StoryObj } from '@storybook/angular';
import { IzSliderComponent } from './iz-slider.component';

const meta: Meta<IzSliderComponent> = {
  title: 'Forms & Inputs/Slider',
  component: IzSliderComponent,
  tags: ['autodocs'],
  args: { label: 'Volume', min: 0, max: 100, step: 1, showValue: true },
};
export default meta;
type Story = StoryObj<IzSliderComponent>;

export const Default: Story = {};
export const WithMinMax: Story = { args: { showMinMax: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Step10: Story = { args: { step: 10, label: 'Rating', max: 10 } };
