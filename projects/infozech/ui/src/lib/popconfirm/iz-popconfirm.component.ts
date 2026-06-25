import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';

/**
 * IzPopconfirmComponent — Tooltip-anchored inline confirmation popup.
 *
 * Wraps its trigger element via `<ng-content>` and displays a small
 * confirmation popover anchored above or below the trigger.
 * Use `[(open)]` for two-way binding support via `openChange`.
 *
 * Figma node: 9009:16936
 *
 * @example
 * <iz-popconfirm
 *   message="Delete this item?"
 *   [(open)]="deleteOpen"
 *   (confirmed)="deleteItem()"
 *   (cancelled)="deleteOpen=false"
 * >
 *   <button (click)="deleteOpen=true">Delete</button>
 * </iz-popconfirm>
 */
@Component({
  selector: 'iz-popconfirm',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-popconfirm-wrap">
      <ng-content></ng-content>
      @if (open) {
        <div
          class="iz-popconfirm iz-popconfirm--{{ placement }}"
          role="dialog"
          aria-modal="false"
          aria-label="Confirm action"
        >
          <p class="iz-popconfirm__message">{{ message }}</p>
          <div class="iz-popconfirm__actions">
            <button
              class="iz-popconfirm__btn iz-popconfirm__btn--cancel"
              type="button"
              (click)="cancel()"
            >{{ cancelLabel }}</button>
            <button
              class="iz-popconfirm__btn iz-popconfirm__btn--confirm"
              type="button"
              (click)="confirm()"
            >{{ confirmLabel }}</button>
          </div>
        </div>
      }
    </div>
  `,
  styleUrl: './iz-popconfirm.component.css',
})
export class IzPopconfirmComponent {
  /** Confirmation question displayed in the popup. */
  @Input() message: string = 'Are you sure?';

  /** Label for the confirm button. */
  @Input() confirmLabel: string = 'Yes';

  /** Label for the cancel button. */
  @Input() cancelLabel: string = 'No';

  /** Controls popup visibility. Supports two-way binding via openChange. */
  @Input({ transform: booleanAttribute }) open: boolean = false;

  /** Position of the popup relative to the trigger element. */
  @Input() placement: 'top' | 'bottom' = 'bottom';

  /** Emitted when the user confirms. */
  @Output() confirmed = new EventEmitter<void>();

  /** Emitted when the user cancels. */
  @Output() cancelled = new EventEmitter<void>();

  /** Emitted on open state changes to support two-way binding. */
  @Output() openChange = new EventEmitter<boolean>();

  /** Fires confirmed event and closes the popover. */
  confirm(): void {
    this.confirmed.emit();
    this.openChange.emit(false);
  }

  /** Fires cancelled event and closes the popover. */
  cancel(): void {
    this.cancelled.emit();
    this.openChange.emit(false);
  }
}
