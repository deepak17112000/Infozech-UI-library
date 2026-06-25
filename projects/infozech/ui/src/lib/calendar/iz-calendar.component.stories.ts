import type { Meta, StoryObj } from '@storybook/angular';
import { IzCalendarComponent, CalendarEvent } from './iz-calendar.component';

const sampleEvents: CalendarEvent[] = [
  { date: new Date(), label: 'Team standup', color: 'var(--iz-color-primary-400)' },
  { date: new Date(), label: 'Design review', color: 'var(--iz-color-teal-400)' },
  {
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 15),
    label: 'Sprint planning',
    color: 'var(--iz-color-warning-400)',
  },
];

const meta: Meta<IzCalendarComponent> = {
  title: 'Data Display/Calendar',
  component: IzCalendarComponent,
  tags: ['autodocs'],
  argTypes: {
    mode: { control: 'select', options: ['month', 'week', 'day'] },
  },
};

export default meta;
type Story = StoryObj<IzCalendarComponent>;

export const MonthView: Story = {
  args: {
    mode: 'month',
    value: null,
    events: [],
  },
};

export const WithEvents: Story = {
  name: 'Month View with Events',
  args: {
    mode: 'month',
    value: null,
    events: sampleEvents,
  },
};

export const WeekView: Story = {
  args: {
    mode: 'week',
    events: sampleEvents,
  },
};

export const DayView: Story = {
  args: {
    mode: 'day',
    events: sampleEvents,
  },
};

export const WithSelectedDate: Story = {
  name: 'With Pre-selected Date',
  args: {
    mode: 'month',
    value: new Date(),
    events: [],
  },
};
