import type { Meta, StoryObj } from '@storybook/angular';
import { IzVideoPlayerComponent } from './iz-video-player.component';

const meta: Meta<IzVideoPlayerComponent> = {
  title: 'Data Display/Video Player',
  component: IzVideoPlayerComponent,
  tags: ['autodocs'],
  argTypes: {
    controls: { control: 'boolean' },
    autoplay: { control: 'boolean' },
    muted: { control: 'boolean' },
    loop: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzVideoPlayerComponent>;

// Using Big Buck Bunny as a freely available sample video
const SAMPLE_SRC = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
const SAMPLE_POSTER = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg';

export const Default: Story = {
  args: {
    src: SAMPLE_SRC,
    poster: SAMPLE_POSTER,
    controls: true,
    autoplay: false,
    muted: false,
    loop: false,
  },
};

export const AutoplayMuted: Story = {
  name: 'Autoplay + Muted (Loop)',
  args: {
    src: SAMPLE_SRC,
    poster: SAMPLE_POSTER,
    controls: true,
    autoplay: true,
    muted: true,
    loop: true,
  },
};

export const NoControls: Story = {
  name: 'No Native Controls',
  args: {
    src: SAMPLE_SRC,
    poster: SAMPLE_POSTER,
    controls: false,
    autoplay: false,
    muted: false,
    loop: false,
  },
};

export const PosterOnly: Story = {
  name: 'Poster Before Play',
  args: {
    src: SAMPLE_SRC,
    poster: SAMPLE_POSTER,
    controls: true,
    autoplay: false,
    muted: false,
    loop: false,
  },
};
