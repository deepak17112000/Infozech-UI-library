import type { Meta, StoryObj } from '@storybook/angular';
import { IzAccordionComponent, IzAccordionItem } from './iz-accordion.component';

const defaultItems: IzAccordionItem[] = [
  {
    id: '1',
    title: 'What is the Infozech Design System?',
    subtitle: 'Overview',
    content:
      'The Infozech Design System is a collection of reusable Angular components that implement the Infozech visual language.',
  },
  {
    id: '2',
    title: 'How do I install the library?',
    content:
      'Run `npm install @infozech/ui` and import the desired components into your Angular standalone component.',
  },
  {
    id: '3',
    title: 'Is dark mode supported?',
    content:
      'Yes. Add `data-theme="dark"` to any ancestor element to switch to dark mode via CSS custom properties.',
  },
];

const meta: Meta<IzAccordionComponent> = {
  title: 'Data Display/Accordion',
  component: IzAccordionComponent,
  tags: ['autodocs'],
  argTypes: {
    allowMultiple: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzAccordionComponent>;

export const Default: Story = {
  args: {
    items: defaultItems,
    allowMultiple: false,
  },
};

export const AllowMultiple: Story = {
  args: {
    items: defaultItems,
    allowMultiple: true,
  },
};

export const WithDisabledItem: Story = {
  args: {
    items: [
      ...defaultItems.slice(0, 2),
      {
        id: '3',
        title: 'This item is disabled',
        content: 'You cannot expand this item.',
        disabled: true,
      },
    ],
    allowMultiple: false,
  },
};
