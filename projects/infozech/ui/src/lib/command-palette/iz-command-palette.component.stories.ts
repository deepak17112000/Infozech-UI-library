import type { Meta, StoryObj } from '@storybook/angular';
import { IzCommandPaletteComponent } from './iz-command-palette.component';

const SAMPLE_COMMANDS = [
  { id: '1', label: 'New File', group: 'File', shortcut: '⌘N', action: () => {} },
  { id: '2', label: 'Open File', group: 'File', shortcut: '⌘O', action: () => {} },
  { id: '3', label: 'Save', group: 'File', shortcut: '⌘S', action: () => {} },
  { id: '4', label: 'Toggle Dark Mode', group: 'View', action: () => {} },
  { id: '5', label: 'Zoom In', group: 'View', shortcut: '⌘+', action: () => {} },
];

const meta: Meta<IzCommandPaletteComponent> = {
  title: 'Navigation/Command Palette',
  component: IzCommandPaletteComponent,
  tags: ['autodocs'],
  args: {
    open: true,
    commands: SAMPLE_COMMANDS,
    placeholder: 'Type a command or search…',
  },
};
export default meta;
type Story = StoryObj<IzCommandPaletteComponent>;

export const Open: Story = {};

export const Empty: Story = { args: { commands: [] } };

export const CustomPlaceholder: Story = {
  args: { placeholder: 'Search actions…', commands: SAMPLE_COMMANDS },
};
