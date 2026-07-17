import {
  Component,
  ChangeDetectionStrategy,
  input
} from '@angular/core';

export interface AvatarItem {
  name: string;
  src?: string;
  color?: string;
}

@Component({
  selector: 'iz-avatar-group',
  standalone: true,
  imports: [],
  template: `
    <div class="iz-avatar-group" [class]="'iz-avatar-group--' + size()">
      @for (avatar of visibleAvatars; track avatar.name; let i = $index) {
        <div
          class="iz-avatar"
          [class]="'iz-avatar--' + size()"
          [title]="avatar.name"
        >
          @if (avatar.src) {
            <img [src]="avatar.src" [alt]="avatar.name" class="iz-avatar__img" />
          } @else {
            <span
              class="iz-avatar__initials"
              [style.background-color]="getAvatarColor(avatar)"
            >{{ getInitials(avatar.name) }}</span>
          }
        </div>
      }
      @if (overflowCount > 0) {
        <div class="iz-avatar iz-avatar--overflow" [class]="'iz-avatar--' + size()">
          <span class="iz-avatar__overflow-label">+{{ overflowCount }}</span>
        </div>
      }
    </div>
  `,
  styleUrl: './iz-avatar-group.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IzAvatarGroupComponent {
  readonly avatars = input<AvatarItem[]>([]);
  readonly max = input<number>(5);
  readonly size = input<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md');

  get visibleAvatars(): AvatarItem[] {
    return this.avatars().slice(0, this.max());
  }

  get overflowCount(): number {
    return Math.max(0, this.avatars().length - this.max());
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(part => part.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  getAvatarColor(avatar: AvatarItem): string {
    if (avatar.color) return avatar.color;
    const colors = [
      'var(--iz-color-primary-500)',
      'var(--iz-color-teal-500)',
      'var(--iz-color-purple-500)',
      'var(--iz-color-success-500)',
      'var(--iz-color-info-500)',
    ];
    let hash = 0;
    for (let i = 0; i < avatar.name.length; i++) {
      hash = avatar.name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  }
}
