import { Component, EventEmitter, Input, Output } from '@angular/core'

@Component({
  selector: 'child-counter',
  standalone: true,
  template: `
    <p>Child value: {{ value }}</p>
    <button (click)="increment.emit()">+1</button>
  `
})
export class ChildCounter {
  @Input({ required: true }) value = 0
  @Output() increment = new EventEmitter<void>()
}
