import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Drawer Footer — the sticky footer bar from the Figma "Drawer Header + Footer" set
 * (node `9192:388`): a white bar with a top border that holds a right-aligned button group
 * (projected content). Pair with `iz-drawer-header` inside `iz-drawer`.
 *
 * Selector: iz-drawer-footer.
 *
 * @example
 * <iz-drawer-footer>
 *   <iz-button type="secondary" label="Cancel" />
 *   <iz-button type="primary" label="Save" />
 * </iz-drawer-footer>
 */
@Component({
  selector: 'iz-drawer-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-drawer-footer" [class.iz-drawer-footer--start]="align() === 'start'" [class.iz-drawer-footer--between]="align() === 'between'">
      <ng-content></ng-content>
    </div>
  `,
  styleUrl: './iz-drawer-footer.component.css',
})
export class IzDrawerFooterComponent {
  /** Horizontal alignment of the footer buttons. */
  readonly align = input<'end' | 'start' | 'between'>('end');
}
