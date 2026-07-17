import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

@Component({
  selector: 'iz-skeleton-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-skeleton-card" aria-hidden="true" aria-busy="true">
      @if (showMedia()) {
        <div class="iz-skeleton-card__media iz-sk"></div>
      }
      <div class="iz-skeleton-card__body">
        @if (showAvatar()) {
          <div class="iz-skeleton-card__avatar-row">
            <div class="iz-skeleton-card__avatar iz-sk"></div>
            <div class="iz-skeleton-card__avatar-lines">
              <div class="iz-sk" style="height:12px;width:120px;border-radius:4px"></div>
              <div class="iz-sk" style="height:10px;width:80px;border-radius:4px;margin-top:6px"></div>
            </div>
          </div>
        }
        <div class="iz-skeleton-card__lines">
          <div class="iz-sk" style="height:14px;width:100%;border-radius:4px"></div>
          <div class="iz-sk" style="height:14px;width:85%;border-radius:4px;margin-top:8px"></div>
          <div class="iz-sk" style="height:14px;width:65%;border-radius:4px;margin-top:8px"></div>
        </div>
        @if (showActions()) {
          <div class="iz-skeleton-card__actions">
            <div class="iz-sk" style="height:32px;width:80px;border-radius:6px"></div>
            <div class="iz-sk" style="height:32px;width:80px;border-radius:6px"></div>
          </div>
        }
      </div>
    </div>
  `,
  styleUrl: './iz-skeleton-card.component.css',
})
export class IzSkeletonCardComponent {
  readonly showMedia = input(true, { transform: booleanAttribute });
  readonly showAvatar = input(false, { transform: booleanAttribute });
  readonly showActions = input(true, { transform: booleanAttribute });
}
