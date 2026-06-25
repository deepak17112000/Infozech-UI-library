import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export type IzContainerMaxWidth = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

@Component({
  selector: 'iz-container',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-container" [class]="'iz-container--' + maxWidth" [class.iz-container--centered]="centered">
      <ng-content></ng-content>
    </div>
  `,
  styleUrl: './iz-container.component.css',
})
export class IzContainerComponent {
  @Input() maxWidth: IzContainerMaxWidth = 'xl';
  @Input() centered = true;
}
