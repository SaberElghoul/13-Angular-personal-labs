import { Component, signal } from '@angular/core'
import { NgIf, NgFor } from '@angular/common'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf, NgFor],
  template: `
    <h2>Built-in Control Flow + Defer</h2>
    @if(show()) {
      <p>@if example is visible</p>
    } @else {
      <p>Hidden</p>
    }

    <button (click)="toggle()">Toggle</button>

    <ul>
      @for (item of items(); track item) {
        <li>{{ item }}</li>
      }
    </ul>

    @defer (on idle) {
      <p>Heavy content (simulated) loaded later…</p>
    }
  `
})
export class AppComponent {
  show = signal(true)
  items = signal(['a', 'b', 'c'])
  toggle(){ this.show.update(v => !v) }
}
