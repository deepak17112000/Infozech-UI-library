import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  model,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';
import { IzBadgeComponent, IzBadgeVariant } from '../badge/iz-badge.component';
import { IzTabsComponent, IzTab } from '../tabs/iz-tabs.component';

/** A key→value meta item in the header strip's detail row. */
export interface IzHeaderMetaItem {
  label: string;
  value: string;
  /** When set, the value renders as an `iz-badge` of this variant (e.g. status). */
  badge?: IzBadgeVariant;
}

/**
 * Header Strip — a page-header bar (Figma node `9065:2494`, "Details at a glance"):
 * an optional leading icon tile + title with inline status slot and right-aligned actions,
 * a **meta row** of key→value chips (plain or status badges), and a **tabs row**.
 *
 * Reuses `iz-icon` (leading tile), `iz-badge` (status meta values) and `iz-tabs` (tab row),
 * matching the component instances Figma nests. The Figma "filters" variant of this page is
 * the `iz-filters` **bar** type.
 *
 * @example
 * <iz-header-strip
 *   title="Monitoring Device Power Supply Problem"
 *   [meta]="[{label:'Ticket ID', value:'TT12443436'},
 *            {label:'Severity', value:'Critical', badge:'error'},
 *            {label:'Status', value:'Resolved', badge:'primary'}]"
 *   [tabs]="tabs" [(activeTab)]="active">
 *   <button izActions izButton>Close Ticket</button>
 * </iz-header-strip>
 */
@Component({
  selector: 'iz-header-strip',
  standalone: true,
  imports: [CommonModule, IzIconComponent, IzBadgeComponent, IzTabsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-header-strip" [class.iz-header-strip--sticky]="sticky()" role="banner">
      <!-- Top row: lead (icon + title + inline status) · actions -->
      <div class="iz-header-strip__top">
        <div class="iz-header-strip__lead">
          @if (icon()) {
            <span class="iz-header-strip__icon" aria-hidden="true">
              <iz-icon [name]="$any(icon())" [size]="20" />
            </span>
          }
          <div class="iz-header-strip__titles">
            <ng-content select="[izBreadcrumb]"></ng-content>
            <div class="iz-header-strip__title-row">
              <h1 class="iz-header-strip__title">{{ title() }}</h1>
              <ng-content select="[izTitleMeta]"></ng-content>
            </div>
            @if (subtitle()) {
              <p class="iz-header-strip__subtitle">{{ subtitle() }}</p>
            }
          </div>
        </div>
        <div class="iz-header-strip__actions" aria-label="Header actions">
          <ng-content select="[izActions]"></ng-content>
        </div>
      </div>

      <!-- Meta row: key→value chips -->
      @if (meta().length) {
        <div class="iz-header-strip__meta">
          @for (m of meta(); track m.label + m.value) {
            <span class="iz-header-strip__meta-item">
              <span class="iz-header-strip__meta-label">{{ m.label }}</span>
              @if (m.badge) {
                <iz-badge [variant]="m.badge" appearance="light" size="sm">{{ m.value }}</iz-badge>
              } @else {
                <span class="iz-header-strip__meta-value">{{ m.value }}</span>
              }
            </span>
          }
        </div>
      }

      <!-- Tabs row -->
      @if (tabs().length) {
        <div class="iz-header-strip__tabs">
          <iz-tabs [tabs]="tabs()" [value]="activeTab()" (valueChange)="activeTab.set($event)" />
        </div>
      }

      <ng-content></ng-content>
    </div>
  `,
  styleUrl: './iz-header-strip.component.css',
})
export class IzHeaderStripComponent {
  /** The main title displayed in the header strip. */
  readonly title = input<string>('');

  /** Optional subtitle displayed below the title. */
  readonly subtitle = input<string>('');

  /** Leading icon rendered in a brand tile (Figma "with icon" variant). */
  readonly icon = input<IzIconName | ''>('');

  /** Key→value meta chips shown in the detail row. */
  readonly meta = input<IzHeaderMetaItem[]>([]);

  /** Tabs shown in the bottom row (reuses `iz-tabs`). */
  readonly tabs = input<IzTab[]>([]);

  /** Active tab value — two-way bindable. */
  readonly activeTab = model<string>('');

  /** When true, the header strip sticks to the top of the viewport on scroll. */
  readonly sticky = input<boolean, unknown>(false, { transform: booleanAttribute });
}
