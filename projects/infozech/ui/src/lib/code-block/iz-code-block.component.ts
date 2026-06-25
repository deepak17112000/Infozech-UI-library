import {
  ChangeDetectionStrategy,
  Component,
  Input,
  Output,
  EventEmitter,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * CodeBlock component — displays formatted code with optional line numbers and copy button.
 *
 * Figma: node 9009:16914 | Selector: iz-code-block
 *
 * @example
 * <iz-code-block code="const x = 1;" language="typescript" />
 * <iz-code-block [code]="snippet" language="html" [showLineNumbers]="false" theme="dark" />
 */

export type IzCodeBlockTheme = 'light' | 'dark';

@Component({
  selector: 'iz-code-block',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="hostClasses">
      <div class="iz-code-block__header">
        <span class="iz-code-block__language">{{ language }}</span>
        @if (showCopy) {
          <button
            class="iz-code-block__copy-btn"
            type="button"
            [attr.aria-label]="copied ? 'Copied' : 'Copy code'"
            (click)="onCopy()"
          >
            @if (copied) {
              <span class="iz-code-block__copy-icon" aria-hidden="true">✓</span>
              <span>Copied</span>
            } @else {
              <span class="iz-code-block__copy-icon" aria-hidden="true">⎘</span>
              <span>Copy</span>
            }
          </button>
        }
      </div>

      <div class="iz-code-block__body">
        @if (showLineNumbers) {
          <div class="iz-code-block__gutter" aria-hidden="true">
            @for (line of lines; track $index) {
              <span class="iz-code-block__line-num">{{ $index + 1 }}</span>
            }
          </div>
        }
        <pre class="iz-code-block__pre"><code class="iz-code-block__code">{{ code }}</code></pre>
      </div>
    </div>
  `,
  styleUrl: './iz-code-block.component.css',
})
export class IzCodeBlockComponent {
  /** Source code string to display. */
  @Input() code = '';

  /** Language label shown in the header (display only, no syntax highlighting). */
  @Input() language = 'plaintext';

  /** Whether to show the copy-to-clipboard button. */
  @Input({ transform: booleanAttribute }) showCopy = true;

  /** Whether to display line numbers in the gutter. */
  @Input({ transform: booleanAttribute }) showLineNumbers = true;

  /** Visual theme of the code block. */
  @Input() theme: IzCodeBlockTheme = 'light';

  /** Emits the code string when the copy button is clicked. */
  @Output() readonly codeCopied = new EventEmitter<string>();

  protected copied = false;
  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  protected get lines(): string[] {
    return this.code.split('\n');
  }

  protected get hostClasses(): string {
    return ['iz-code-block', `iz-code-block--${this.theme}`].join(' ');
  }

  protected onCopy(): void {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(this.code).then(() => {
        this.triggerCopiedFeedback();
      });
    } else {
      this.triggerCopiedFeedback();
    }
    this.codeCopied.emit(this.code);
  }

  private triggerCopiedFeedback(): void {
    this.copied = true;
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
    }
    this.copyTimer = setTimeout(() => {
      this.copied = false;
    }, 2000);
  }
}
