import type { Meta, StoryObj } from '@storybook/angular';
import { IzModalComponent } from './iz-modal.component';

const meta: Meta<IzModalComponent> = {
  title: 'Feedback & Overlays/Modal',
  component: IzModalComponent,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
    },
    closed: { action: 'closed' },
  },
  args: {
    open: true,
    title: 'Dialog Title',
    size: 'md',
    closeOnBackdrop: true,
  },
};

export default meta;
type Story = StoryObj<IzModalComponent>;

export const Default: Story = {
  args: {
    open: true,
    title: 'Edit Profile',
    size: 'md',
  },
  render: (args) => ({
    props: args,
    template: `
      <iz-modal [open]="open" [title]="title" [size]="size" [closeOnBackdrop]="closeOnBackdrop" (closed)="closed()">
        <p>This is the modal body. Add your content here.</p>
        <div izModalFooter>
          <button style="padding:8px 16px;border:1px solid #ccc;border-radius:4px;cursor:pointer">Cancel</button>
          <button style="padding:8px 16px;background:#2563eb;color:white;border:none;border-radius:4px;cursor:pointer">Save</button>
        </div>
      </iz-modal>
    `,
  }),
};

export const Large: Story = {
  args: {
    open: true,
    title: 'Large Dialog',
    size: 'lg',
  },
  render: (args) => ({
    props: args,
    template: `
      <iz-modal [open]="open" [title]="title" [size]="size" (closed)="closed()">
        <p>Large modal with more horizontal space for complex content.</p>
      </iz-modal>
    `,
  }),
};

export const Small: Story = {
  args: {
    open: true,
    title: 'Confirm',
    size: 'sm',
  },
  render: (args) => ({
    props: args,
    template: `
      <iz-modal [open]="open" [title]="title" [size]="size" (closed)="closed()">
        <p>A compact dialog for brief interactions.</p>
      </iz-modal>
    `,
  }),
};

export const NoBackdropClose: Story = {
  args: {
    open: true,
    title: 'Required Action',
    size: 'md',
    closeOnBackdrop: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <iz-modal [open]="open" [title]="title" [size]="size" [closeOnBackdrop]="closeOnBackdrop" (closed)="closed()">
        <p>Clicking the backdrop will not close this dialog.</p>
      </iz-modal>
    `,
  }),
};
