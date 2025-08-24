import { Component, signal } from '@angular/core'
import { ChildCounter } from './child.component'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChildCounter],
  template: `
    <h2>@Input / @Output</h2>
    <child-counter [value]="count()" (increment)="inc()"></child-counter>
  `
})
export class AppComponent {
  count = signal(0)
  inc(){ this.count.update(n => n + 1) }
}
