import { Component, signal } from '@angular/core'

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <h1>Angular Labs — Hello Standalone</h1>
    <p>Count: {{ count() }}</p>
    <button (click)="inc()">Increment</button>
  `
})
export class AppComponent {
  count = signal(0)
  inc(){ this.count.update(n => n + 1) }
}
