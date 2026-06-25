import type { Meta, StoryObj } from '@storybook/angular';
import { IzScrollbarComponent } from './iz-scrollbar.component';

const meta: Meta<IzScrollbarComponent> = {
  title: 'Navigation/Scrollbar',
  component: IzScrollbarComponent,
  tags: ['autodocs'],
  argTypes: {
    maxHeight: { control: 'text' },
    axis: {
      control: { type: 'select' },
      options: ['x', 'y', 'both'],
    },
  },
};

export default meta;
type Story = StoryObj<IzScrollbarComponent>;

const loremItems = Array.from({ length: 30 }, (_, i) => `List item ${i + 1} — lorem ipsum dolor sit amet`);

export const Default: Story = {
  args: {
    maxHeight: '200px',
    axis: 'y',
  },
  render: (args) => ({
    props: { ...args, items: loremItems },
    template: `
      <iz-scrollbar [maxHeight]="maxHeight" [axis]="axis">
        <ul style="margin: 0; padding: 8px 16px; list-style: disc;">
          <li *ngFor="let item of items" style="padding: 4px 0; white-space: nowrap;">{{ item }}</li>
        </ul>
      </iz-scrollbar>
    `,
  }),
};

export const HorizontalScroll: Story = {
  name: 'Horizontal Scroll',
  args: {
    axis: 'x',
  },
  render: (args) => ({
    props: args,
    template: `
      <iz-scrollbar [axis]="axis" style="width: 400px; display: block;">
        <div style="display: flex; gap: 12px; padding: 16px; width: max-content;">
          <div *ngFor="let n of [1,2,3,4,5,6,7,8,9,10]"
            style="width: 120px; height: 80px; border: 1px solid #ddd; border-radius: 6px;
                   display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            Card {{ n }}
          </div>
        </div>
      </iz-scrollbar>
    `,
  }),
};

export const BothAxes: Story = {
  name: 'Both Axes',
  args: {
    maxHeight: '200px',
    axis: 'both',
  },
  render: (args) => ({
    props: args,
    template: `
      <iz-scrollbar [maxHeight]="maxHeight" [axis]="axis" style="width: 400px; display: block;">
        <table style="border-collapse: collapse; width: max-content;">
          <thead>
            <tr>
              <th *ngFor="let col of ['ID','Name','Email','Role','Department','Status','Last Active','Actions']"
                style="padding: 8px 20px; border: 1px solid #ddd; background: #f5f5f5; white-space: nowrap; text-align: left;">
                {{ col }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let row of [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]">
              <td *ngFor="let col of ['ID','Name','Email','Role','Department','Status','Last Active','Actions']"
                style="padding: 8px 20px; border: 1px solid #eee; white-space: nowrap;">
                {{ col }}-{{ row }}
              </td>
            </tr>
          </tbody>
        </table>
      </iz-scrollbar>
    `,
  }),
};
