import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component,
  HostListener, inject, booleanAttribute,
  input,
  output
} from '@angular/core';

@Component({
  selector: 'iz-splitter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-splitter" [class]="'iz-splitter--' + orientation()">
      <div class="iz-splitter__pane iz-splitter__pane--primary" [style.flexBasis]="primarySize">
        <ng-content select="[izPrimary]"></ng-content>
      </div>
      <div
        class="iz-splitter__divider"
        [attr.aria-label]="'Resize panes'"
        role="separator"
        [attr.aria-orientation]="orientation()"
        tabindex="0"
        (mousedown)="startDrag($event)"
        (keydown.arrowLeft)="adjustSize(-10)"
        (keydown.arrowRight)="adjustSize(10)"
        (keydown.arrowUp)="adjustSize(-10)"
        (keydown.arrowDown)="adjustSize(10)"
      >
        <span class="iz-splitter__handle" aria-hidden="true"></span>
      </div>
      <div class="iz-splitter__pane iz-splitter__pane--secondary">
        <ng-content select="[izSecondary]"></ng-content>
      </div>
    </div>
  `,
  styleUrl: './iz-splitter.component.css',
})
export class IzSplitterComponent {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly initialSize = input(50);
  readonly minSize = input(15);
  readonly maxSize = input(85);
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly sizeChange = output<number>();

  protected primarySize = '50%';
  private isDragging = false;
  private startPos = 0;
  private startSize = 50;
  private containerSize = 0;
  private readonly cdr = inject(ChangeDetectorRef);

  protected startDrag(event: MouseEvent): void {
    if (this.disabled()) return;
    this.isDragging = true;
    this.startPos = this.orientation() === 'horizontal' ? event.clientX : event.clientY;
    const rect = (event.currentTarget as HTMLElement).closest('.iz-splitter')?.getBoundingClientRect();
    this.containerSize = rect ? (this.orientation() === 'horizontal' ? rect.width : rect.height) : 500;
    this.startSize = parseFloat(this.primarySize);
    event.preventDefault();
  }

  @HostListener('document:mousemove', ['$event'])
  protected onMouseMove(event: MouseEvent): void {
    if (!this.isDragging) return;
    const current = this.orientation() === 'horizontal' ? event.clientX : event.clientY;
    const delta = ((current - this.startPos) / this.containerSize) * 100;
    const clamped = Math.max(this.minSize(), Math.min(this.maxSize(), this.startSize + delta));
    this.primarySize = clamped + '%';
    this.sizeChange.emit(clamped);
    this.cdr.markForCheck();
  }

  @HostListener('document:mouseup')
  protected stopDrag(): void { this.isDragging = false; }

  protected adjustSize(delta: number): void {
    const current = parseFloat(this.primarySize);
    const next = Math.max(this.minSize(), Math.min(this.maxSize(), current + delta));
    this.primarySize = next + '%';
    this.sizeChange.emit(next);
    this.cdr.markForCheck();
  }
}
