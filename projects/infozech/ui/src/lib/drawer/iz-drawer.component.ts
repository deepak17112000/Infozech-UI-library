import { ChangeDetectionStrategy, Component, booleanAttribute, input, output } from '@angular/core';
import { IzIconComponent } from '../icon/iz-icon.component';

/**
 * Side-panel width types — Figma "Site Panels Types" (node 9009:16933):
 * `sm` = 30 %, `md` = 50 %, `lg` = 88 % of the viewport width.
 */
export type IzDrawerSize = 'sm' | 'md' | 'lg';

/**
 * Figma defines the drawer as a **side panel** (left / right). `top` / `bottom`
 * are retained as a non-Figma convenience for sheet-style overlays.
 */
export type IzDrawerPlacement = 'left' | 'right' | 'top' | 'bottom';

/**
 * Iz drawer — an overlay **side panel**, faithful to the Figma "Drawer / Side Panel"
 * component (node 9009:16933, COMPONENT_SET "Site Panels Types"). It renders a white
 * header (optional back button + title/subtitle + projected actions + close), an optional
 * sub-navigation tab strip, a scrollable grey body, and an optional white sticky footer.
 *
 * Width follows the Figma types via `size` (`sm` 30 % / `md` 50 % / `lg` 88 %); pass an
 * explicit `width` to override. Content is projected — place any `iz-*` components
 * (tables, forms, description lists…) in the body.
 *
 * @example
 * <iz-drawer [open]="open" title="Site details" subtitle="MH-PUN-014" size="md"
 *            [hasFooter]="true" (closed)="open=false">
 *   <button izDrawerActions class="icon-btn">…</button>
 *   <iz-tabs-strip izDrawerSubnav [tabs]="tabs" [(value)]="tab" />
 *   … body content …
 *   <div izDrawerFooter>
 *     <iz-button type="secondary" label="Cancel" (clicked)="open=false" />
 *     <iz-button type="primary" label="Save" (clicked)="open=false" />
 *   </div>
 * </iz-drawer>
 */
@Component({
  selector: 'iz-drawer',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div
        class="iz-drawer-backdrop"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title() || 'Drawer'"
        (click)="onBackdropClick()"
        (keydown.escape)="closed.emit()"
      >
        <div
          class="iz-drawer iz-drawer--{{ placement() }} iz-drawer--{{ size() }}"
          [style.width]="sideWidth()"
          [style.height]="vertHeight()"
          (click)="$event.stopPropagation()"
        >
          <header class="iz-drawer__header">
            <div class="iz-drawer__heading">
              @if (backLabel()) {
                <button
                  class="iz-drawer__back"
                  type="button"
                  [attr.aria-label]="'Back to ' + backLabel()"
                  (click)="back.emit()"
                ><iz-icon name="arrow-left" [size]="18" /></button>
              }
              <div class="iz-drawer__titles">
                @if (title()) { <h2 class="iz-drawer__title">{{ title() }}</h2> }
                @if (subtitle()) { <p class="iz-drawer__subtitle">{{ subtitle() }}</p> }
              </div>
            </div>
            <div class="iz-drawer__actions">
              <ng-content select="[izDrawerActions]"></ng-content>
              <button class="iz-drawer__close" type="button" aria-label="Close drawer" (click)="closed.emit()"><iz-icon name="close" [size]="20" /></button>
            </div>
          </header>

          @if (hasSubnav()) {
            <div class="iz-drawer__subnav">
              <ng-content select="[izDrawerSubnav]"></ng-content>
            </div>
          }

          <div class="iz-drawer__body">
            <ng-content></ng-content>
          </div>

          @if (hasFooter()) {
            <footer class="iz-drawer__footer">
              <ng-content select="[izDrawerFooter]"></ng-content>
            </footer>
          }
        </div>
      </div>
    }
  `,
  styleUrl: './iz-drawer.component.css',
})
export class IzDrawerComponent {
  /** Whether the drawer is visible. */
  readonly open = input(false, { transform: booleanAttribute });
  /** Header title. */
  readonly title = input('');
  /** Optional header subtitle below the title. */
  readonly subtitle = input('');
  /** When set, a back button is shown in the header; clicking emits `back`. */
  readonly backLabel = input('');
  /** Side of the screen the panel is anchored to. Figma = side panel (`left`/`right`). */
  readonly placement = input<IzDrawerPlacement>('right');
  /** Figma width type: `sm` 30 % / `md` 50 % / `lg` 88 %. Ignored when `width` is set. */
  readonly size = input<IzDrawerSize>('sm');
  /** Explicit width override for side placements (e.g. `'480px'`). Wins over `size`. */
  readonly width = input('');
  /** Height for `top` / `bottom` placements. */
  readonly height = input('50vh');
  /** Close when the backdrop is clicked. */
  readonly closeOnBackdrop = input(true, { transform: booleanAttribute });
  /** Render the sub-navigation row (project a tab strip into `[izDrawerSubnav]`). */
  readonly hasSubnav = input(false, { transform: booleanAttribute });
  /** Render the sticky footer (project buttons into `[izDrawerFooter]`). */
  readonly hasFooter = input(false, { transform: booleanAttribute });

  /** Emitted when the drawer requests to close (close button, backdrop, Esc). */
  readonly closed = output<void>();
  /** Emitted when the header back button is clicked. */
  readonly back = output<void>();

  /** Inline width for side placements — an explicit `width` overrides the `size` class. */
  protected sideWidth(): string | null {
    const p = this.placement();
    if (p !== 'left' && p !== 'right') return null;
    return this.width() || null;
  }

  /** Inline height for `top` / `bottom` placements. */
  protected vertHeight(): string | null {
    const p = this.placement();
    return (p === 'top' || p === 'bottom') ? this.height() : null;
  }

  protected onBackdropClick(): void {
    if (this.closeOnBackdrop()) { this.closed.emit(); }
  }
}
