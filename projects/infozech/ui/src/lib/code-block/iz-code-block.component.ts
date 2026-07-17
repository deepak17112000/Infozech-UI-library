import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  output
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent } from '../icon/iz-icon.component';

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
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="hostClasses">
      <div class="iz-code-block__header">
        <span class="iz-code-block__language">{{ language() }}</span>
        @if (showCopy()) {
          <button
            class="iz-code-block__copy-btn"
            type="button"
            [attr.aria-label]="copied ? 'Copied' : 'Copy code'"
            (click)="onCopy()"
          >
            @if (copied) {
              <span class="iz-code-block__copy-icon" aria-hidden="true"><iz-icon name="check" [size]="14" /></span>
              <span>Copied</span>
            } @else {
              <span class="iz-code-block__copy-icon" aria-hidden="true"><iz-icon name="copy" [size]="14" /></span>
              <span>Copy</span>
            }
          </button>
        }
      </div>

      <div class="iz-code-block__body">
        @if (showLineNumbers()) {
          <div class="iz-code-block__gutter" aria-hidden="true">
            @for (line of lines; track $index) {
              <span class="iz-code-block__line-num">{{ $index + 1 }}</span>
            }
          </div>
        }
        <pre class="iz-code-block__pre"><code class="iz-code-block__code">{{ code() }}</code></pre>
      </div>
    </div>
  `,
  styleUrl: './iz-code-block.component.css',
})
export class IzCodeBlockComponent {
  /** Source code string to display. */
  readonly code = input('');

  /** Language label shown in the header (display only, no syntax highlighting). */
  readonly language = input('plaintext');

  /** Whether to show the copy-to-clipboard button. */
  readonly showCopy = input(true, { transform: booleanAttribute });

  /** Whether to display line numbers in the gutter. */
  readonly showLineNumbers = input(true, { transform: booleanAttribute });

  /** Visual theme of the code block. */
  readonly theme = input<IzCodeBlockTheme>('light');

  /** Emits the code string when the copy button is clicked. */
  readonly codeCopied = output<string>();

  protected copied = false;
  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  protected get lines(): string[] {
    return this.code().split('\n');
  }

  protected get hostClasses(): string {
    return ['iz-code-block', `iz-code-block--${this.theme()}`].join(' ');
  }

  protected onCopy(): void {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(this.code()).then(() => {
        this.triggerCopiedFeedback();
      });
    } else {
      this.triggerCopiedFeedback();
    }
    this.codeCopied.emit(this.code());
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
