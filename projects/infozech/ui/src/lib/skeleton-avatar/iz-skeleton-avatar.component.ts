import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IzSkeletonAvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type IzSkeletonAvatarShape = 'circle' | 'square';

@Component({
  selector: 'iz-skeleton-avatar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="iz-skeleton-avatar iz-skeleton-avatar--{{size()}} iz-skeleton-avatar--{{shape()}}" aria-hidden="true" aria-busy="true"></div>`,
  styleUrl: './iz-skeleton-avatar.component.css',
})
export class IzSkeletonAvatarComponent {
  readonly size = input<IzSkeletonAvatarSize>('md');
  readonly shape = input<IzSkeletonAvatarShape>('circle');
}
