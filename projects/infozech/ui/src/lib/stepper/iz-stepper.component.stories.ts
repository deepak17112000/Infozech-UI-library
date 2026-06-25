import type { Meta, StoryObj } from '@storybook/angular';
import { IzStepperComponent, IzStep } from './iz-stepper.component';

const meta: Meta<IzStepperComponent> = {
  title: 'Navigation/Stepper (Horizontal)',
  component: IzStepperComponent,
  tags: ['autodocs'],
  argTypes: {
    steps: { control: 'object' },
    activeStep: { control: { type: 'number', min: 0 } },
    stepClick: { action: 'stepClick' },
  },
};

export default meta;
type Story = StoryObj<IzStepperComponent>;

const defaultSteps: IzStep[] = [
  { label: 'Account Info', subtitle: 'Name and email', status: 'pending' },
  { label: 'Preferences', subtitle: 'Set your options', status: 'active' },
  { label: 'Review', status: 'pending' },
];

export const Default: Story = {
  args: {
    steps: defaultSteps,
    activeStep: 1,
  },
};

export const WithCompleted: Story = {
  name: 'With Completed Steps',
  args: {
    steps: [
      { label: 'Account Info', subtitle: 'Done', status: 'completed' },
      { label: 'Preferences', subtitle: 'Done', status: 'completed' },
      { label: 'Review', status: 'active' },
      { label: 'Submit', status: 'pending' },
    ] satisfies IzStep[],
    activeStep: 2,
  },
};

export const WithError: Story = {
  name: 'With Error State',
  args: {
    steps: [
      { label: 'Personal Details', status: 'completed' },
      { label: 'Payment', subtitle: 'Card declined', status: 'error' },
      { label: 'Confirmation', status: 'pending' },
    ] satisfies IzStep[],
    activeStep: 1,
  },
};

export const AllStatuses: Story = {
  name: 'All Statuses',
  args: {
    steps: [
      { label: 'Completed', status: 'completed' },
      { label: 'Active', status: 'active' },
      { label: 'Error', status: 'error' },
      { label: 'Pending', status: 'pending' },
    ] satisfies IzStep[],
    activeStep: 1,
  },
};

export const ManySteps: Story = {
  name: 'Many Steps',
  args: {
    steps: [
      { label: 'Step 1', status: 'completed' },
      { label: 'Step 2', status: 'completed' },
      { label: 'Step 3', status: 'completed' },
      { label: 'Step 4', status: 'active' },
      { label: 'Step 5', status: 'pending' },
      { label: 'Step 6', status: 'pending' },
    ] satisfies IzStep[],
    activeStep: 3,
  },
};
