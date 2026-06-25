import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';

/**
 * IzConfirmDialogComponent — Centered confirmation overlay for destructive or critical actions.
 *
 * Renders a backdrop with an icon, title, message, and confirm/cancel action buttons.
 * Use `variant="danger"` for irreversible destructive actions.
 *
 * Figma node: 9009:16932
 *
 * @example
 * <iz-confirm-dialog
 *   [open]="showConfirm"
 *   title="Delete record?"
 *   message="This action cannot be undone."
 *   variant="danger"
 *   (confirmed)="deleteRecord()"
 *   (cancelled)="showConfirm=false"
 * ></iz-confirm-dialog>
 */
@Component({
  selector: 'iz-confirm-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open) {
      <div
        class="iz-modal-backdrop"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title"
      >
        <div class="iz-confirm">
          <span
            class="iz-confirm__icon iz-confirm__icon--{{ variant }}"
            aria-hidden="true"
          >{{ variant === 'danger' ? '!' : '?' }}</span>
          <h2 class="iz-confirm__title">{{ title }}</h2>
          <p class="iz-confirm__message">{{ message }}</p>
          <div class="iz-confirm__actions">
            <button
              class="iz-btn iz-btn--ghost"
              type="button"
              (click)="cancelled.emit()"
            >{{ cancelLabel }}</button>
            <button
              class="iz-btn"
              [class.iz-btn--danger]="variant === 'danger'"
              [class.iz-btn--primary]="variant !== 'danger'"
              type="button"
              (click)="confirmed.emit()"
            >{{ confirmLabel }}</button>
          </div>
        </div>
      </div>
    }
  `,
  styleUrl: './iz-confirm-dialog.component.css',
})
export class IzConfirmDialogComponent {
  /** Controls dialog visibility. */
  @Input({ transform: booleanAttribute }) open: boolean = false;

  /** Dialog heading. Also used as aria-label. */
  @Input() title: string = 'Confirm action';

  /** Descriptive text explaining what will happen. */
  @Input() message: string = '';

  /** Label for the primary confirm button. */
  @Input() confirmLabel: string = 'Confirm';

  /** Label for the secondary cancel button. */
  @Input() cancelLabel: string = 'Cancel';

  /**
   * Controls icon and confirm button appearance.
   * Use 'danger' for destructive actions.
   */
  @Input() variant: 'default' | 'danger' = 'default';

  /** Emitted when the user clicks the confirm button. */
  @Output() confirmed = new EventEmitter<void>();

  /** Emitted when the user clicks the cancel button. */
  @Output() cancelled = new EventEmitter<void>();
}
