import type { Meta, StoryObj } from '@storybook/angular';
import { IzTourComponent, IzTourStep } from './iz-tour.component';

const SAMPLE_STEPS: IzTourStep[] = [
  {
    title: 'Welcome to Infozech',
    content: 'This guided tour will walk you through the key features of the platform. It only takes a minute.',
  },
  {
    title: 'Navigate with ease',
    content: 'Use the sidebar to switch between modules. Your favourites are pinned to the top for quick access.',
  },
  {
    title: "You're all set!",
    content: 'Explore the dashboard and start creating. You can replay this tour any time from the Help menu.',
  },
];

const meta: Meta<IzTourComponent> = {
  title: 'Feedback & Overlays/Tour',
  component: IzTourComponent,
  tags: ['autodocs'],
  argTypes: {
    completed: { action: 'completed' },
    skipped: { action: 'skipped' },
  },
  args: {
    active: true,
    steps: SAMPLE_STEPS,
    startStep: 0,
  },
};

export default meta;
type Story = StoryObj<IzTourComponent>;

export const Default: Story = {
  args: {
    active: true,
    steps: SAMPLE_STEPS,
    startStep: 0,
  },
};

export const SingleStep: Story = {
  args: {
    active: true,
    steps: [
      {
        title: 'Quick tip',
        content: 'Press Ctrl+K to open the command palette and quickly jump to any page.',
      },
    ],
    startStep: 0,
  },
};
