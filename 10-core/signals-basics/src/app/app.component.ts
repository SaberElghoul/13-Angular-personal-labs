import { Component, signal, computed, effect } from '@angular/core'

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <h2>Signals Basics</h2>
    <p>Count: {{ count() }}</p>
    <p>Double: {{ double() }}</p>
    <button (click)="count.update(n => n + 1)">Increment</button>
  `
})
export class AppComponent {
  count = signal(1)
  double = computed(() => this.count() * 2)
  constructor(){
    effect(() => console.log('count changed =>', this.count()))
  }
}
