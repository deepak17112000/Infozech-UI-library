import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/**
 * Iz icon — renders a thin line icon (Figma uses Font Awesome 6 Pro Light;
 * this library ships an equivalent inline-SVG set so consumers need no icon
 * font or external dependency). Icons inherit the current text color
 * (`currentColor`) and size from the `size` input.
 *
 * Figma: Iconography page (node 9009:16850). Stroke style matches FA-Light (~1.5).
 *
 * @example
 * <iz-icon name="plus" />
 * <iz-icon name="search" [size]="16" />
 * <iz-icon name="bell" [size]="20" ariaLabel="Notifications" />
 */
export type IzIconName =
  | 'plus' | 'minus' | 'close' | 'check' | 'search' | 'bell'
  | 'chevron-down' | 'chevron-up' | 'chevron-left' | 'chevron-right'
  | 'chevrons-left' | 'chevrons-right' | 'chevrons-up-down'
  | 'arrow-left' | 'arrow-right' | 'ellipsis-v' | 'ellipsis-h'
  | 'eye' | 'eye-off' | 'image' | 'edit' | 'trash' | 'filter' | 'settings' | 'calendar' | 'clock'
  | 'upload' | 'download' | 'external-link' | 'grid' | 'user' | 'user-plus' | 'file'
  | 'info' | 'check-circle' | 'alert-circle' | 'alert-triangle' | 'x-circle' | 'copy'
  // Two-tone domain nav icons (Figma "Side Navigation Bar", node 9009:16887): navy/slate
  // primary strokes inherit currentColor, the green accent uses --iz-brand-secondary.
  | 'dashboard' | 'requests' | 'sites' | 'landlords' | 'properties'
  | 'tickets' | 'reports' | 'config' | 'billing';

/** Inner SVG markup (24×24 viewBox, drawn with stroke=currentColor). */
const IZ_ICON_PATHS: Record<IzIconName, string> = {
  'plus': '<path d="M12 5v14M5 12h14"/>',
  'minus': '<path d="M5 12h14"/>',
  'close': '<path d="M18 6 6 18M6 6l12 12"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-up': '<path d="m18 15-6-6-6 6"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'chevrons-left': '<path d="m11 17-5-5 5-5M18 17l-5-5 5-5"/>',
  'chevrons-right': '<path d="m6 17 5-5-5-5M13 17l5-5-5-5"/>',
  'chevrons-up-down': '<path d="m7 15 5 5 5-5M7 9l5-5 5 5"/>',
  'arrow-left': '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
  'ellipsis-v': '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
  'ellipsis-h': '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  'eye': '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  'eye-off': '<path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a13.16 13.16 0 0 1-1.67 2.68M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61M14.12 14.12a3 3 0 1 1-4.24-4.24M2 2l20 20"/>',
  'image': '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  'edit': '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  'trash': '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  'filter': '<path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3Z"/>',
  'settings': '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
  'calendar': '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  'file': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  'external-link': '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  'grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  'user-plus': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m22 4-10 10.01-3-3"/>',
  'alert-circle': '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
  'alert-triangle': '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4M12 17h.01"/>',
  'x-circle': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
  'copy': '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  // --- Two-tone domain nav icons (green accent = --iz-brand-secondary) ---
  'dashboard': '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M2 20h20"/><path style="stroke:var(--iz-brand-secondary)" d="M7 13l3-3 2.5 2.5L17 8"/><path style="stroke:var(--iz-brand-secondary)" d="M14 8h3v3"/>',
  'requests': '<circle cx="12" cy="6" r="2.5"/><path d="M8 12.5a4 4 0 0 1 8 0"/><path style="stroke:var(--iz-brand-secondary)" d="M4 15h16v2a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/>',
  'sites': '<circle cx="12" cy="5" r="1"/><path d="M12 6v5"/><path d="M9 7a4.2 4.2 0 0 1 6 0"/><path d="M6.5 5a8 8 0 0 1 11 0"/><path style="stroke:var(--iz-brand-secondary)" d="M12 22s4-3.6 4-6.5a4 4 0 0 0-8 0c0 2.9 4 6.5 4 6.5z"/><circle style="stroke:var(--iz-brand-secondary)" cx="12" cy="15.5" r="1.4"/>',
  'landlords': '<circle cx="9" cy="7" r="2.6"/><path d="M4 19a5 5 0 0 1 10 0"/><path d="M15 5.2a2.6 2.6 0 0 1 0 5"/><circle style="stroke:var(--iz-brand-secondary)" cx="17.5" cy="16.5" r="2.2"/><path style="stroke:var(--iz-brand-secondary)" d="M17.5 13.4v-1M17.5 20.6v-1M20.6 16.5h1M13.4 16.5h1"/>',
  'properties': '<path d="M7 21 12 4l5 17"/><path d="M9 14h6M8 17.5h8"/><circle style="stroke:var(--iz-brand-secondary)" cx="16.5" cy="7" r="1.9"/><path style="stroke:var(--iz-brand-secondary)" d="M16.5 4.3v-.9M16.5 10.7v-.9M19.6 7h.9M12.5 7h.9"/>',
  'tickets': '<path d="M4 15a8 8 0 0 1 16 0"/><path d="M3 15h18"/><path d="M9.5 8.6V7a2.5 2.5 0 0 1 5 0v1.6"/><circle style="stroke:var(--iz-brand-secondary)" cx="12" cy="19.5" r="2"/><path style="stroke:var(--iz-brand-secondary)" d="M12 17v-.6M12 22v-.6M14.5 19.5h.6M9 19.5h.6"/>',
  'reports': '<path d="M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"/><path d="M13 3l5 5M18 8h-5V3"/><path d="M8 10h4M8 13.5h3"/><path style="stroke:var(--iz-brand-secondary)" d="M13 18l2 2 4-4"/>',
  'config': '<circle cx="12" cy="12" r="3.2"/><path d="M12 8.6v-1.2M12 15.4v1.2M8.6 12h-1.2M15.4 12h1.2M9.74 9.74l-.85-.85M14.26 9.74l.85-.85M9.74 14.26l-.85.85M14.26 14.26l.85.85"/><path style="stroke:var(--iz-brand-secondary)" d="M10.5 12l1 1 2-2"/>',
  'billing': '<rect x="3" y="6.5" width="18" height="11" rx="1.5"/><path style="stroke:var(--iz-brand-secondary)" d="M12 9v6"/><path style="stroke:var(--iz-brand-secondary)" d="M13.7 10.4c0-.8-.8-1.2-1.7-1.2s-1.7.5-1.7 1.3.8 1.1 1.7 1.3 1.7.5 1.7 1.3-.8 1.3-1.7 1.3-1.7-.5-1.7-1.2"/>',
};

@Component({
  selector: 'iz-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<svg
    [attr.width]="size()"
    [attr.height]="size()"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    [attr.stroke-width]="strokeWidth()"
    stroke-linecap="round"
    stroke-linejoin="round"
    [attr.role]="ariaLabel() ? 'img' : null"
    [attr.aria-label]="ariaLabel() || null"
    [attr.aria-hidden]="ariaLabel() ? null : 'true'"
    [innerHTML]="svg()"
  ></svg>`,
  styles: [`:host{display:inline-flex;line-height:0;color:inherit}`],
})
export class IzIconComponent {
  /** Icon name from the bundled set. */
  readonly name = input.required<IzIconName>();
  /** Pixel size of the square icon. Defaults to 20. */
  readonly size = input<number>(20);
  /** Stroke width — 1.5 matches the Figma FA-Light style. */
  readonly strokeWidth = input<number>(1.5);
  /** Accessible label; when omitted the icon is `aria-hidden`. */
  readonly ariaLabel = input<string>('');

  private readonly sanitizer = inject(DomSanitizer);

  protected readonly svg = computed<SafeHtml>(() =>
    this.sanitizer.bypassSecurityTrustHtml(IZ_ICON_PATHS[this.name()] ?? ''),
  );
}
