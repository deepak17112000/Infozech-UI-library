import { ChangeDetectionStrategy, Component, booleanAttribute, input, model } from '@angular/core';
import { IzIconComponent } from '../icon/iz-icon.component';

export type IzFormLayoutVariant = 'vertical' | 'horizontal' | 'grid';

/**
 * Form Layout / Form Section — the compositional form template from Figma node `9009:16884`
 * ("Form Layout with or without Accordion"): a section header (title + optional assignee/meta,
 * optionally **collapsible** like an accordion) over a field area that can be a responsive
 * **grid** (1–4 columns, collapsing to one column under 768px). Fields are projected — wrap each in
 * `iz-form-field` for the label / required marker / hint, and place a full-width `iz-textarea`
 * (via `iz-form-field fullWidth`) at the bottom, exactly as the Figma section is assembled.
 *
 * Selector: iz-form-layout.
 *
 * @example
 * <iz-form-layout title="Civil Feasibility" meta="Assignee: design.user@infozech.com"
 *                 variant="grid" [columns]="3" collapsible>
 *   <iz-form-field label="Site Type" required><iz-select .../></iz-form-field>
 *   <iz-form-field label="Description" fullWidth><iz-textarea .../></iz-form-field>
 *   <button izFormActions>Save</button>
 * </iz-form-layout>
 */
@Component({
  selector: 'iz-form-layout',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form
      class="iz-form-layout"
      [class]="'iz-form-layout--' + variant()"
      [class.iz-form-layout--compact]="compact()"
      [style.--iz-form-cols]="columns()"
      (submit)="$event.preventDefault()"
      novalidate
    >
      @if (title() || collapsible()) {
        <div class="iz-form-layout__header">
          @if (collapsible()) {
            <button
              type="button"
              class="iz-form-layout__toggle"
              [attr.aria-expanded]="!collapsed()"
              (click)="toggle()"
            >
              <iz-icon [name]="collapsed() ? 'chevron-right' : 'chevron-down'" [size]="18" />
              <span class="iz-form-layout__title">{{ title() }}</span>
            </button>
          } @else {
            <h2 class="iz-form-layout__title">{{ title() }}</h2>
          }
          @if (meta()) {
            <span class="iz-form-layout__meta">{{ meta() }}</span>
          }
        </div>
      }

      @if (subtitle() && !collapsed()) {
        <p class="iz-form-layout__subtitle">{{ subtitle() }}</p>
      }

      @if (!collapsed()) {
        <div class="iz-form-layout__fields">
          <ng-content></ng-content>
        </div>
        @if (hasActions()) {
          <div class="iz-form-layout__actions">
            <ng-content select="[izFormActions]"></ng-content>
          </div>
        }
      }
    </form>
  `,
  styleUrl: './iz-form-layout.component.css',
})
export class IzFormLayoutComponent {
  /** Section title (rendered in the header). */
  readonly title = input('');
  /** Optional subtitle below the header. */
  readonly subtitle = input('');
  /** Assignee / meta text shown alongside the title. */
  readonly meta = input('');
  /** Field arrangement — 'vertical' (stacked), 'horizontal' (row), or 'grid'. */
  readonly variant = input<IzFormLayoutVariant>('vertical');
  /** Grid column count (grid variant). Collapses to 1 column under 768px. */
  readonly columns = input(1);
  /** Tighter spacing. */
  readonly compact = input(false, { transform: booleanAttribute });
  /** Show the `[izFormActions]` footer slot. */
  readonly hasActions = input(true, { transform: booleanAttribute });
  /** Render the header as an accordion toggle. */
  readonly collapsible = input(false, { transform: booleanAttribute });
  /** Collapsed state (accordion) — two-way bindable. */
  readonly collapsed = model(false);

  protected toggle(): void {
    this.collapsed.update((v) => !v);
  }
}
