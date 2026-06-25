import type { Meta, StoryObj } from '@storybook/angular';
import { IzCodeBlockComponent } from './iz-code-block.component';

const typescriptSnippet = `import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: '<h1>Hello Infozech</h1>',
})
export class AppComponent {
  title = 'Infozech Design System';
}`;

const htmlSnippet = `<iz-button variant="primary" size="md" (click)="handleClick()">
  Submit Form
</iz-button>`;

const meta: Meta<IzCodeBlockComponent> = {
  title: 'Data Display/Code Block',
  component: IzCodeBlockComponent,
  tags: ['autodocs'],
  argTypes: {
    theme: { control: 'select', options: ['light', 'dark'] },
    showCopy: { control: 'boolean' },
    showLineNumbers: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzCodeBlockComponent>;

export const Default: Story = {
  args: {
    code: typescriptSnippet,
    language: 'typescript',
    theme: 'light',
    showCopy: true,
    showLineNumbers: true,
  },
};

export const DarkTheme: Story = {
  name: 'Dark Theme',
  args: {
    code: typescriptSnippet,
    language: 'typescript',
    theme: 'dark',
    showCopy: true,
    showLineNumbers: true,
  },
};

export const HTMLSnippet: Story = {
  name: 'HTML Snippet',
  args: {
    code: htmlSnippet,
    language: 'html',
    theme: 'light',
    showCopy: true,
    showLineNumbers: false,
  },
};

export const NoCopyNoLineNumbers: Story = {
  name: 'Minimal (No Copy, No Line Numbers)',
  args: {
    code: 'npm install @infozech/ui',
    language: 'bash',
    theme: 'light',
    showCopy: false,
    showLineNumbers: false,
  },
};
