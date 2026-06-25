import type { Meta, StoryObj } from '@storybook/angular';
import { IzSearchableSelectComponent } from './iz-searchable-select.component';

const OPTIONS = [
  { label: 'Angular', value: 'ng' }, { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' }, { label: 'Svelte', value: 'svelte' },
];

const meta: Meta<IzSearchableSelectComponent> = {
  title: 'Forms & Inputs/Searchable Select',
  component: IzSearchableSelectComponent,
  tags: ['autodocs'],
  args: { label: 'Framework', options: OPTIONS },
};
export default meta;
type Story = StoryObj<IzSearchableSelectComponent>;

export const Default: Story = {};
export const Error: Story = { args: { state: 'error', errorMessage: 'Please select a framework' } };
export const Disabled: Story = { args: { disabled: true } };
