import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  output
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * VideoPlayer component — native HTML5 video element with design-system wrapper.
 *
 * Figma: node 9009:16916 | Selector: iz-video-player
 *
 * @example
 * <iz-video-player src="/intro.mp4" poster="/thumb.jpg" />
 * <iz-video-player src="/loop.mp4" [autoplay]="true" [muted]="true" [loop]="true" [controls]="false" />
 */
@Component({
  selector: 'iz-video-player',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-video-player">
      <video
        class="iz-video-player__video"
        [src]="src() || null"
        [poster]="poster() || null"
        [controls]="controls() || null"
        [autoplay]="autoplay() || null"
        [muted]="muted() || null"
        [loop]="loop() || null"
        (play)="videoPlay.emit()"
        (pause)="videoPause.emit()"
        (ended)="videoEnded.emit()"
        (error)="videoError.emit()"
        aria-label="Video player"
        playsinline
      >
        Your browser does not support the video element.
      </video>
    </div>
  `,
  styleUrl: './iz-video-player.component.css',
})
export class IzVideoPlayerComponent {
  /** URL of the video source. */
  readonly src = input('');

  /** URL of the poster image shown before playback begins. */
  readonly poster = input('');

  /** Whether to show native browser video controls. */
  readonly controls = input(true, { transform: booleanAttribute });

  /** Whether the video starts playing automatically. */
  readonly autoplay = input(false, { transform: booleanAttribute });

  /** Whether the video is muted (required for autoplay in most browsers). */
  readonly muted = input(false, { transform: booleanAttribute });

  /** Whether the video loops after reaching the end. */
  readonly loop = input(false, { transform: booleanAttribute });

  /** Emits when the video starts playing. */
  readonly videoPlay = output<void>();

  /** Emits when the video is paused. */
  readonly videoPause = output<void>();

  /** Emits when the video playback ends. */
  readonly videoEnded = output<void>();

  /** Emits when the video encounters a load or playback error. */
  readonly videoError = output<void>();
}
