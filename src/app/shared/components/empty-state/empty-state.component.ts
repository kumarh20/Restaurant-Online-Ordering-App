import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.component.html',
  styleUrls: ['./empty-state.component.scss'],
})
export class EmptyStateComponent {
  @Input() icon: string = 'pi-inbox';
  @Input() message: string = '';
  @Input() buttonLabel: string = '';

  @Output() btnClicked: EventEmitter<void> = new EventEmitter<void>();

  clickedBtn(): void {
    this.btnClicked.emit();
  }
}
