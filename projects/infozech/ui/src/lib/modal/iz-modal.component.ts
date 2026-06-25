import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';

/**
 * IzModalComponent — Accessible modal dialog with configurable size and backdrop behaviour.
 *
 * Supports named slot footer via `[izModalFooter]` content projection.
 * Emits `closed` when the close button or backdrop is clicked.
 *
 * Figma node: 9009:16931
 *
 * @example
 * <iz-modal [open]="showModal" title="Edit Profile" size="md" (closed)="showModal=false">
 *   <p>Modal body content here.</p>
 *   <div izModalFooter>
 *     <button (click)="save()">Save</button>
 *   </div>
 * </iz-modal>
 */
@Component({
  selector: 'iz-modal',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open) {
      <div
        class="iz-modal-backdrop"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title"
        (click)="onBackdropClick($event)"
      >
        <div
          class="iz-modal iz-modal--{{ size }}"
          (click)="$event.stopPropagation()"
        >
          <div class="iz-modal__header">
            @if (title) {
              <h2 class="iz-modal__title" id="modal-title">{{ title }}</h2>
            }
            <button
              class="iz-modal__close"
              type="button"
              aria-label="Close modal"
              (click)="closed.emit()"
            >✕</button>
          </div>
          <div class="iz-modal__body">
            <ng-content></ng-content>
          </div>
          <div class="iz-modal__footer">
            <ng-content select="[izModalFooter]"></ng-content>
          </div>
        </div>
      </div>
    }
  `,
  styleUrl: './iz-modal.component.css',
})
export class IzModalComponent {
  /** Controls dialog visibility. */
  @Input({ transform: booleanAttribute }) open: boolean = false;

  /** Dialog title shown in the header. Also used as aria-label. */
  @Input() title: string = '';

  /** Controls the maximum width of the dialog panel. */
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' = 'md';

  /** When true, clicking the backdrop emits closed. */
  @Input({ transform: booleanAttribute }) closeOnBackdrop: boolean = true;

  /** Emitted when the modal should close. */
  @Output() closed = new EventEmitter<void>();

  /** Handles backdrop click, delegating to close if closeOnBackdrop is true. */
  onBackdropClick(event: MouseEvent): void {
    if (this.closeOnBackdrop) {
      this.closed.emit();
    }
  }
}
