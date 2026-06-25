import type { Meta, StoryObj } from '@storybook/angular';
import { IzCarouselComponent, IzCarouselSlideComponent } from './iz-carousel.component';

const meta: Meta<IzCarouselComponent> = {
  title: 'Data Display/Carousel',
  component: IzCarouselComponent,
  tags: ['autodocs'],
  argTypes: {
    autoPlay: { control: 'boolean' },
    interval: { control: { type: 'number', min: 1000, step: 500 } },
    showDots: { control: 'boolean' },
    showArrows: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzCarouselComponent>;

const slideStyle = (bg: string) =>
  `style="height:200px;display:flex;align-items:center;justify-content:center;background:${bg};color:#fff;font-size:1.5rem;font-weight:600;border-radius:var(--iz-radius-md);"`;

export const Default: Story = {
  args: {
    showDots: true,
    showArrows: true,
    autoPlay: false,
    interval: 3000,
  },
  render: (args) => ({
    props: args,
    imports: [IzCarouselComponent, IzCarouselSlideComponent],
    template: `
      <iz-carousel
        [showDots]="showDots"
        [showArrows]="showArrows"
        [autoPlay]="autoPlay"
        [interval]="interval"
        style="max-width:640px;"
      >
        <iz-carousel-slide><div ${slideStyle('var(--iz-color-primary-500)')}>Slide 1</div></iz-carousel-slide>
        <iz-carousel-slide><div ${slideStyle('var(--iz-color-teal-500)')}>Slide 2</div></iz-carousel-slide>
        <iz-carousel-slide><div ${slideStyle('var(--iz-color-warning-500)')}>Slide 3</div></iz-carousel-slide>
      </iz-carousel>
    `,
  }),
};

export const AutoPlay: Story = {
  args: {
    showDots: true,
    showArrows: true,
    autoPlay: true,
    interval: 2000,
  },
  render: (args) => ({
    props: args,
    imports: [IzCarouselComponent, IzCarouselSlideComponent],
    template: `
      <iz-carousel
        [showDots]="showDots"
        [showArrows]="showArrows"
        [autoPlay]="autoPlay"
        [interval]="interval"
        style="max-width:640px;"
      >
        <iz-carousel-slide><div ${slideStyle('var(--iz-color-primary-600)')}>Auto Slide 1</div></iz-carousel-slide>
        <iz-carousel-slide><div ${slideStyle('var(--iz-color-success-500)')}>Auto Slide 2</div></iz-carousel-slide>
        <iz-carousel-slide><div ${slideStyle('var(--iz-color-danger-500)')}>Auto Slide 3</div></iz-carousel-slide>
      </iz-carousel>
    `,
  }),
};

export const DotsOnly: Story = {
  name: 'Dots Only (No Arrows)',
  args: {
    showDots: true,
    showArrows: false,
    autoPlay: false,
    interval: 3000,
  },
  render: (args) => ({
    props: args,
    imports: [IzCarouselComponent, IzCarouselSlideComponent],
    template: `
      <iz-carousel [showDots]="showDots" [showArrows]="showArrows" style="max-width:480px;">
        <iz-carousel-slide><div ${slideStyle('var(--iz-color-primary-400)')}>Slide A</div></iz-carousel-slide>
        <iz-carousel-slide><div ${slideStyle('var(--iz-color-purple-500)')}>Slide B</div></iz-carousel-slide>
      </iz-carousel>
    `,
  }),
};

export const SingleSlide: Story = {
  args: { showDots: true, showArrows: true, autoPlay: false, interval: 3000 },
  render: (args) => ({
    props: args,
    imports: [IzCarouselComponent, IzCarouselSlideComponent],
    template: `
      <iz-carousel [showDots]="showDots" [showArrows]="showArrows" style="max-width:400px;">
        <iz-carousel-slide><div ${slideStyle('var(--iz-color-info-500)')}>Only Slide</div></iz-carousel-slide>
      </iz-carousel>
    `,
  }),
};
