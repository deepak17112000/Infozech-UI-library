import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

@Component({
  selector: 'iz-loading-overlay',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (loading()) {
      <div
        class="iz-loading-overlay"
        [class.iz-loading-overlay--fullscreen]="fullscreen()"
        [class.iz-loading-overlay--blur]="blur()"
        role="status"
        [attr.aria-label]="label()"
        aria-live="polite"
        aria-busy="true"
      >
        <div class="iz-loading-overlay__content">
          <span class="iz-loading-overlay__spinner" aria-hidden="true">
            <svg class="iz-loading-overlay__svg" viewBox="0 0 24 24" fill="none">
              <circle class="iz-loading-overlay__track" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"/>
              <circle class="iz-loading-overlay__arc" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            </svg>
          </span>
          @if (label()) { <p class="iz-loading-overlay__label">{{ label() }}</p> }
        </div>
      </div>
    }
  `,
  styleUrl: './iz-loading-overlay.component.css',
})
export class IzLoadingOverlayComponent {
  readonly loading = input(false, { transform: booleanAttribute });
  readonly fullscreen = input(false, { transform: booleanAttribute });
  readonly blur = input(false, { transform: booleanAttribute });
  readonly label = input('Loading...');
}
