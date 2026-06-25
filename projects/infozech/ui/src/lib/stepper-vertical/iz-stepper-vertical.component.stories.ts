import type { Meta, StoryObj } from '@storybook/angular';
import { IzStepperVerticalComponent, IzStep } from './iz-stepper-vertical.component';

const meta: Meta<IzStepperVerticalComponent> = {
  title: 'Navigation/Stepper (Vertical)',
  component: IzStepperVerticalComponent,
  tags: ['autodocs'],
  argTypes: {
    steps: { control: 'object' },
    activeStep: { control: { type: 'number', min: 0 } },
    stepClick: { action: 'stepClick' },
  },
};

export default meta;
type Story = StoryObj<IzStepperVerticalComponent>;

const defaultSteps: IzStep[] = [
  { label: 'Account Setup', subtitle: 'Enter your credentials', status: 'pending' },
  { label: 'Profile Details', subtitle: 'Personal information', status: 'active' },
  { label: 'Review & Submit', status: 'pending' },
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
      { label: 'Account Setup', subtitle: 'Completed successfully', status: 'completed' },
      { label: 'Profile Details', subtitle: 'Completed successfully', status: 'completed' },
      { label: 'Review & Submit', subtitle: 'In progress', status: 'active' },
      { label: 'Confirmation', status: 'pending' },
    ] satisfies IzStep[],
    activeStep: 2,
  },
};

export const WithError: Story = {
  name: 'With Error State',
  args: {
    steps: [
      { label: 'Account Setup', status: 'completed' },
      { label: 'Payment Info', subtitle: 'Verification failed', status: 'error' },
      { label: 'Review & Submit', status: 'pending' },
    ] satisfies IzStep[],
    activeStep: 1,
  },
};

export const AllStatuses: Story = {
  name: 'All Statuses',
  args: {
    steps: [
      { label: 'Completed Step', subtitle: 'This step is done', status: 'completed' },
      { label: 'Active Step', subtitle: 'Currently in progress', status: 'active' },
      { label: 'Error Step', subtitle: 'Something went wrong', status: 'error' },
      { label: 'Pending Step', subtitle: 'Not yet started', status: 'pending' },
    ] satisfies IzStep[],
    activeStep: 1,
  },
};

export const LongContent: Story = {
  name: 'Long Step Content',
  args: {
    steps: [
      {
        label: 'Business Information',
        subtitle: 'Provide your company name, registration number, and primary address for verification.',
        status: 'completed',
      },
      {
        label: 'Document Upload',
        subtitle: 'Upload required identification documents (passport, utility bill, etc.).',
        status: 'active',
      },
      {
        label: 'Background Check',
        subtitle: 'Our team will verify your submitted documents within 2-3 business days.',
        status: 'pending',
      },
      {
        label: 'Account Activation',
        status: 'pending',
      },
    ] satisfies IzStep[],
    activeStep: 1,
  },
};
