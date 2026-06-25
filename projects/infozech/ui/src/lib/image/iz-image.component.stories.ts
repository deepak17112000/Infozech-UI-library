import type { Meta, StoryObj } from '@storybook/angular';
import { IzImageComponent } from './iz-image.component';

const meta: Meta<IzImageComponent> = {
  title: 'Data Display/Image',
  component: IzImageComponent,
  tags: ['autodocs'],
  argTypes: {
    ratio: { control: 'select', options: ['auto', '1:1', '4:3', '16:9'] },
    objectFit: { control: 'select', options: ['cover', 'contain'] },
    lazy: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzImageComponent>;

export const Default: Story = {
  args: {
    src: 'https://picsum.photos/seed/infozech/800/450',
    alt: 'Sample landscape photo',
    ratio: '16:9',
    objectFit: 'cover',
    lazy: true,
    fallback: '',
  },
};

export const Square: Story = {
  name: '1:1 Square',
  args: {
    src: 'https://picsum.photos/seed/square/400/400',
    alt: 'Square photo',
    ratio: '1:1',
    objectFit: 'cover',
    lazy: true,
  },
  render: (args) => ({
    props: args,
    template: `<iz-image [src]="src" [alt]="alt" [ratio]="ratio" [objectFit]="objectFit" [lazy]="lazy" style="max-width:300px; display:block;" />`,
  }),
};

export const Contain: Story = {
  name: 'Object Fit: Contain',
  args: {
    src: 'https://picsum.photos/seed/contain/600/400',
    alt: 'Photo with contain fit',
    ratio: '4:3',
    objectFit: 'contain',
    lazy: true,
  },
};

export const WithFallback: Story = {
  name: 'With Fallback on Error',
  args: {
    src: 'https://invalid-url.example.com/broken.jpg',
    alt: 'Broken image with fallback',
    ratio: '16:9',
    objectFit: 'cover',
    lazy: false,
    fallback: 'https://picsum.photos/seed/fallback/800/450',
  },
};

export const NoFallbackPlaceholder: Story = {
  name: 'No Fallback (Placeholder)',
  args: {
    src: 'https://invalid-url.example.com/broken.jpg',
    alt: 'Image with placeholder',
    ratio: '16:9',
    objectFit: 'cover',
    lazy: false,
    fallback: '',
  },
};
