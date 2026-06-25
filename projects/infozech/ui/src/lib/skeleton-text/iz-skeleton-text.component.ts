import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'iz-skeleton-text',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-skeleton-text" aria-hidden="true" aria-busy="true">
      @for (line of lines; track $index; let last = $last) {
        <div
          class="iz-skeleton-text__line"
          [style.width]="last && lastLineWidth !== '100%' ? lastLineWidth : '100%'"
          [style.height]="lineHeight"
        ></div>
      }
    </div>
  `,
  styleUrl: './iz-skeleton-text.component.css',
})
export class IzSkeletonTextComponent {
  @Input() lineCount = 3;
  @Input() lineHeight = '14px';
  @Input() lastLineWidth = '70%';

  protected get lines(): number[] {
    return Array.from({ length: this.lineCount }, (_, i) => i);
  }
}
