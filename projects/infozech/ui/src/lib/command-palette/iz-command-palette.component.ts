import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  effect,
  ElementRef,
  HostListener,
  inject,
  ViewChild,
  input,
  model,
  output
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

/**
 * Command Palette — global search and command launcher modal.
 *
 * Figma: node 9009:16891 | Selector: iz-command-palette
 * Annotation: Opens with Ctrl+K / Cmd+K. Filters commands by typing.
 * Supports categories, icons, and keyboard shortcuts. Keyboard navigable.
 *
 * @example
 * <iz-command-palette [commands]="allCommands" [(open)]="paletteOpen" />
 */

export interface IzCommand {
  label: string;
  icon?: IzIconName;
  category?: string;
  shortcut?: string;
  action: () => void;
}

@Component({
  selector: 'iz-command-palette',
  standalone: true,
  imports: [CommonModule, FormsModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div
        class="iz-cmd-backdrop"
        role="presentation"
        (click)="onBackdropClick($event)"
      >
        <div
          class="iz-cmd-modal"
          role="dialog"
          [attr.aria-label]="ariaLabel()"
          aria-modal="true"
          (click)="$event.stopPropagation()"
        >
          <!-- Search input -->
          <div class="iz-cmd-search">
            <span class="iz-cmd-search__icon" aria-hidden="true">
              <iz-icon name="search" [size]="18" />
            </span>
            <input
              #searchInput
              class="iz-cmd-search__input"
              role="combobox"
              [attr.aria-expanded]="filteredGroups.length > 0"
              aria-autocomplete="list"
              [attr.aria-controls]="listId"
              [attr.aria-activedescendant]="activeItemId"
              [attr.aria-label]="searchLabel()"
              type="text"
              [placeholder]="placeholder()"
              [(ngModel)]="query"
              (ngModelChange)="onQueryChange()"
              (keydown)="onKeydown($event)"
              autocomplete="off"
              spellcheck="false"
            />
            @if (query) {
              <button
                class="iz-cmd-search__clear"
                type="button"
                aria-label="Clear search"
                (click)="clearQuery()"
              >
                <iz-icon name="close" [size]="16" />
              </button>
            }
          </div>

          <!-- Results list -->
          <div
            class="iz-cmd-results"
            [id]="listId"
            role="listbox"
            [attr.aria-label]="resultsLabel()"
          >
            @if (filteredGroups.length === 0) {
              <div class="iz-cmd-empty" role="status" aria-live="polite">
                {{ emptyText() }}
              </div>
            }

            @for (group of filteredGroups; track group.category) {
              <div class="iz-cmd-group" role="group" [attr.aria-label]="group.category">
                @if (group.category) {
                  <p class="iz-cmd-group__label">{{ group.category }}</p>
                }
                @for (cmd of group.commands; track cmd.label; let i = $index) {
                  <button
                    class="iz-cmd-item"
                    role="option"
                    [id]="getItemId(group.category, i)"
                    [class.iz-cmd-item--active]="isActiveItem(group.category, i)"
                    [attr.aria-selected]="isActiveItem(group.category, i)"
                    (click)="executeCommand(cmd)"
                    (mouseenter)="setActiveByGroupAndIndex(group.category, i)"
                  >
                    @if (cmd.icon) {
                      <span class="iz-cmd-item__icon" aria-hidden="true">
                        <iz-icon [name]="cmd.icon" [size]="18" />
                      </span>
                    }
                    <span class="iz-cmd-item__label">{{ cmd.label }}</span>
                    @if (cmd.shortcut) {
                      <span
                        class="iz-cmd-item__shortcut"
                        [attr.aria-label]="'keyboard shortcut ' + cmd.shortcut"
                      >
                        {{ cmd.shortcut }}
                      </span>
                    }
                  </button>
                }
              </div>
            }
          </div>

          <!-- Footer hint -->
          <div class="iz-cmd-footer" aria-hidden="true">
            <span class="iz-cmd-footer__hint">
              <kbd>↑↓</kbd> navigate &nbsp;·&nbsp; <kbd>↵</kbd> select &nbsp;·&nbsp; <kbd>Esc</kbd> close
            </span>
          </div>
        </div>
      </div>
    }
  `,
  styleUrl: './iz-command-palette.component.css',
})
export class IzCommandPaletteComponent {
  /** All available commands. */
  readonly commands = input<IzCommand[]>([]);

  /** Controls the open/closed state. Supports two-way binding. */
  readonly open = model(false);

  /** Placeholder text for the search input. */
  readonly placeholder = input('Type a command or search…');

  /** Text shown when no results match the query. */
  readonly emptyText = input('No commands found.');

  /** Accessible label for the dialog. */
  readonly ariaLabel = input('Command palette');

  /** Accessible label for the search input. */
  readonly searchLabel = input('Search commands');

  /** Accessible label for the results listbox. */
  readonly resultsLabel = input('Command results');

  // openChange removed — model() auto-emits `openChange` with the new value.

  /** Emits when the palette is closed. */
  readonly closed = output<void>();

  @ViewChild('searchInput') private _searchInput?: ElementRef<HTMLInputElement>;

  protected query = '';
  protected filteredGroups: { category: string; commands: IzCommand[] }[] = [];
  protected activeCategory = '';
  protected activeIndex = 0;

  readonly listId = `iz-cmd-list-${Math.random().toString(36).slice(2, 9)}`;

  private readonly cdr = inject(ChangeDetectorRef);
  private _wasOpen = false;

  /**
   * Reactively rebuild the filtered groups when `commands()` changes, and reset
   * + focus the search on the rising edge of `open()`. Signal inputs do not fire
   * `ngOnChanges`, so this effect replaces the former lifecycle hook.
   */
  private readonly _syncGroups = effect(() => {
    const isOpen = this.open();
    this.commands(); // track so the list rebuilds when commands change
    this._buildFilteredGroups();
    if (isOpen && !this._wasOpen) {
      this.query = '';
      this._buildFilteredGroups();
      this._resetActive();
      setTimeout(() => this._searchInput?.nativeElement.focus(), 0);
    }
    this._wasOpen = isOpen;
    this.cdr.markForCheck();
  });

  @HostListener('document:keydown', ['$event'])
  onGlobalKeydown(event: KeyboardEvent): void {
    const isCtrlK = (event.ctrlKey || event.metaKey) && event.key === 'k';
    if (isCtrlK) {
      event.preventDefault();
      this.open() ? this.closePalette() : this.openPalette();
    }
  }

  protected onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('iz-cmd-backdrop')) {
      this.closePalette();
    }
  }

  protected onQueryChange(): void {
    this._buildFilteredGroups();
    this._resetActive();
  }

  protected clearQuery(): void {
    this.query = '';
    this._buildFilteredGroups();
    this._resetActive();
    this._searchInput?.nativeElement.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const allItems = this._flatItems();
    const total = allItems.length;
    if (total === 0) return;

    const currentFlat = this._flatIndexOf(this.activeCategory, this.activeIndex);

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (currentFlat + 1) % total;
      this._setActiveByFlatIndex(next, allItems);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (currentFlat - 1 + total) % total;
      this._setActiveByFlatIndex(prev, allItems);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (currentFlat >= 0 && currentFlat < total) {
        this.executeCommand(allItems[currentFlat].cmd);
      }
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.closePalette();
    }
  }

  protected executeCommand(cmd: IzCommand): void {
    cmd.action();
    this.closePalette();
  }

  protected getItemId(category: string, index: number): string {
    return `${this.listId}-${category.replace(/\s+/g, '-')}-${index}`;
  }

  protected get activeItemId(): string {
    return this.getItemId(this.activeCategory, this.activeIndex);
  }

  protected isActiveItem(category: string, index: number): boolean {
    return this.activeCategory === category && this.activeIndex === index;
  }

  protected setActiveByGroupAndIndex(category: string, index: number): void {
    this.activeCategory = category;
    this.activeIndex = index;
  }

  private openPalette(): void {
    this.open.set(true);
    this.query = '';
    this._buildFilteredGroups();
    this._resetActive();
    setTimeout(() => this._searchInput?.nativeElement.focus(), 0);
  }

  private closePalette(): void {
    this.open.set(false);
    this.closed.emit();
  }

  private _buildFilteredGroups(): void {
    const q = this.query.trim().toLowerCase();
    const filtered = q
      ? this.commands().filter((c) => c.label.toLowerCase().includes(q))
      : [...this.commands()];

    const groupMap = new Map<string, IzCommand[]>();
    for (const cmd of filtered) {
      const cat = cmd.category ?? '';
      const existing = groupMap.get(cat);
      if (existing) {
        existing.push(cmd);
      } else {
        groupMap.set(cat, [cmd]);
      }
    }

    this.filteredGroups = Array.from(groupMap.entries()).map(([category, commands]) => ({
      category,
      commands,
    }));
  }

  private _resetActive(): void {
    if (this.filteredGroups.length > 0) {
      this.activeCategory = this.filteredGroups[0].category;
      this.activeIndex = 0;
    } else {
      this.activeCategory = '';
      this.activeIndex = 0;
    }
  }

  private _flatItems(): { category: string; index: number; cmd: IzCommand }[] {
    const result: { category: string; index: number; cmd: IzCommand }[] = [];
    for (const group of this.filteredGroups) {
      group.commands.forEach((cmd, i) => {
        result.push({ category: group.category, index: i, cmd });
      });
    }
    return result;
  }

  private _flatIndexOf(category: string, index: number): number {
    const all = this._flatItems();
    return all.findIndex((item) => item.category === category && item.index === index);
  }

  private _setActiveByFlatIndex(
    flatIndex: number,
    allItems: { category: string; index: number; cmd: IzCommand }[]
  ): void {
    const item = allItems[flatIndex];
    if (item) {
      this.activeCategory = item.category;
      this.activeIndex = item.index;
    }
  }
}
