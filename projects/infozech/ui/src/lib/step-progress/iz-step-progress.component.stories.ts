import type { Meta, StoryObj } from '@storybook/angular';
import { IzStepProgressComponent } from './iz-step-progress.component';

const meta: Meta<IzStepProgressComponent> = {
  title: 'Loaders & Progress/Step Progress',
  component: IzStepProgressComponent,
  tags: ['autodocs'],
  args: { currentStep: 2, totalSteps: 5, showLabel: true },
};
export default meta;
type Story = StoryObj<IzStepProgressComponent>;

export const Default: Story = {};
export const WithStepLabel: Story = { args: { stepLabel: 'Personal Details', currentStep: 2, totalSteps: 4 } };
export const FirstStep: Story = { args: { currentStep: 1, totalSteps: 3 } };
export const LastStep: Story = { args: { currentStep: 5, totalSteps: 5 } };
export const NoLabel: Story = { args: { showLabel: false } };
