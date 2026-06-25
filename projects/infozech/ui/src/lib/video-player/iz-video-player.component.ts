import {
  ChangeDetectionStrategy,
  Component,
  Input,
  Output,
  EventEmitter,
  booleanAttribute,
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
        [src]="src || null"
        [poster]="poster || null"
        [controls]="controls || null"
        [autoplay]="autoplay || null"
        [muted]="muted || null"
        [loop]="loop || null"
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
  @Input() src = '';

  /** URL of the poster image shown before playback begins. */
  @Input() poster = '';

  /** Whether to show native browser video controls. */
  @Input({ transform: booleanAttribute }) controls = true;

  /** Whether the video starts playing automatically. */
  @Input({ transform: booleanAttribute }) autoplay = false;

  /** Whether the video is muted (required for autoplay in most browsers). */
  @Input({ transform: booleanAttribute }) muted = false;

  /** Whether the video loops after reaching the end. */
  @Input({ transform: booleanAttribute }) loop = false;

  /** Emits when the video starts playing. */
  @Output() readonly videoPlay = new EventEmitter<void>();

  /** Emits when the video is paused. */
  @Output() readonly videoPause = new EventEmitter<void>();

  /** Emits when the video playback ends. */
  @Output() readonly videoEnded = new EventEmitter<void>();

  /** Emits when the video encounters a load or playback error. */
  @Output() readonly videoError = new EventEmitter<void>();
}
