import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  output
} from '@angular/core';
import { IzIconComponent } from '../icon/iz-icon.component';
import { IzButtonComponent } from '../button/iz-button.component';

/**
 * Confirmation Dialog — Figma node `9009:16932`: a compact centered dialog with a **title + close**
 * header, a message, and a right-aligned **[Cancel] [Confirm]** footer (Confirm = navy primary).
 * Reuses `iz-button` (footer) and `iz-icon` (close). Use `variant="danger"` for destructive intent.
 *
 * @example
 * <iz-confirm-dialog [open]="show" title="Are you sure you want to delete this message?"
 *   message="This message will be permanently removed."
 *   confirmLabel="Delete" (confirmed)="remove()" (cancelled)="show=false" />
 */
@Component({
  selector: 'iz-confirm-dialog',
  standalone: true,
  imports: [IzIconComponent, IzButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div
        class="iz-modal-backdrop"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title()"
      >
        <div class="iz-confirm">
          <div class="iz-confirm__header">
            <h2 class="iz-confirm__title">{{ title() }}</h2>
            <button
              class="iz-confirm__close"
              type="button"
              aria-label="Close"
              (click)="cancelled.emit()"
            ><iz-icon name="close" [size]="18" /></button>
          </div>

          @if (message()) {
            <p class="iz-confirm__message">{{ message() }}</p>
          }

          <div class="iz-confirm__actions">
            <iz-button type="secondary" size="small" [label]="cancelLabel()" (clicked)="cancelled.emit()" />
            <iz-button type="primary" size="small" [label]="confirmLabel()" (clicked)="confirmed.emit()" />
          </div>
        </div>
      </div>
    }
  `,
  styleUrl: './iz-confirm-dialog.component.css',
})
export class IzConfirmDialogComponent {
  /** Controls dialog visibility. */
  readonly open = input<boolean, unknown>(false, { transform: booleanAttribute });

  /** Dialog heading. Also used as aria-label. */
  readonly title = input<string>('Confirm action');

  /** Descriptive text explaining what will happen. */
  readonly message = input<string>('');

  /** Label for the primary confirm button. */
  readonly confirmLabel = input<string>('Confirm');

  /** Label for the secondary cancel button. */
  readonly cancelLabel = input<string>('Cancel');

  /** Destructive-intent hint (reserved; the Figma confirm button is navy in all cases). */
  readonly variant = input<'default' | 'danger'>('default');

  /** Emitted when the user clicks the confirm button. */
  readonly confirmed = output<void>();

  /** Emitted when the user clicks cancel or the close button. */
  readonly cancelled = output<void>();
}
