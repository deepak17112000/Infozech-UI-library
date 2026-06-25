import type { Meta, StoryObj } from '@storybook/angular';
import { IzLoadingOverlayComponent } from './iz-loading-overlay.component';

const meta: Meta<IzLoadingOverlayComponent> = {
  title: 'Loaders & Progress/Loading Overlay',
  component: IzLoadingOverlayComponent,
  tags: ['autodocs'],
  args: { loading: true, label: 'Loading...', fullscreen: false, blur: false },
};
export default meta;
type Story = StoryObj<IzLoadingOverlayComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    template: `<div style="position:relative;height:200px;border:1px solid #ccc;border-radius:8px;padding:20px"><p>Content behind overlay</p><iz-loading-overlay [loading]="loading" [label]="label"></iz-loading-overlay></div>`,
  }),
};
export const WithBlur: Story = { args: { blur: true } };
export const NoLabel: Story = { args: { label: '' } };
export const Hidden: Story = { args: { loading: false } };
