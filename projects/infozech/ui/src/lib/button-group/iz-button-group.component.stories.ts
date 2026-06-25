import type { Meta, StoryObj } from '@storybook/angular';
import { IzButtonGroupComponent, IzButtonGroupOption } from './iz-button-group.component';

const viewOptions: IzButtonGroupOption[] = [
  { label: 'List', value: 'list', icon: 'list' },
  { label: 'Grid', value: 'grid', icon: 'grid_view' },
  { label: 'Map', value: 'map', icon: 'map' },
];

const densityOptions: IzButtonGroupOption[] = [
  { label: 'Compact', value: 'compact' },
  { label: 'Default', value: 'default' },
  { label: 'Comfortable', value: 'comfortable' },
];

const iconOnlyOptions: IzButtonGroupOption[] = [
  { label: '', value: 'bold', icon: 'format_bold' },
  { label: '', value: 'italic', icon: 'format_italic' },
  { label: '', value: 'underline', icon: 'format_underlined' },
];

const withDisabledOptions: IzButtonGroupOption[] = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month', disabled: true },
  { label: 'Year', value: 'year', disabled: true },
];

const meta: Meta<IzButtonGroupComponent> = {
  title: 'Buttons & Actions/Button Group',
  component: IzButtonGroupComponent,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['medium', 'small'] },
    value: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<IzButtonGroupComponent>;

export const Default: Story = {
  args: {
    options: viewOptions,
    value: 'list',
    size: 'medium',
    ariaLabel: 'View mode',
  },
};

export const SmallSize: Story = {
  name: 'Small Size',
  args: {
    options: viewOptions,
    value: 'grid',
    size: 'small',
    ariaLabel: 'View mode (small)',
  },
};

export const IconOnly: Story = {
  name: 'Icon Only (Text Formatting)',
  args: {
    options: iconOnlyOptions,
    value: 'bold',
    size: 'medium',
    ariaLabel: 'Text formatting',
  },
};

export const WithDisabledOptions: Story = {
  name: 'With Disabled Options',
  args: {
    options: withDisabledOptions,
    value: 'day',
    size: 'medium',
    ariaLabel: 'Time range',
  },
};

export const DensityPicker: Story = {
  name: 'Density Picker (Label Only)',
  args: {
    options: densityOptions,
    value: 'default',
    size: 'small',
    ariaLabel: 'Table density',
  },
};
