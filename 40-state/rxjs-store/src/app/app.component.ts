import { Component, inject } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { TodoStore } from './todo.store'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>State with RxJS + signals</h2>
    <input [(ngModel)]="value" placeholder="new todo" />
    <button (click)="add()">Add</button>
    <ul>
      <li *ngFor="let t of store.todos()">{{ t }}</li>
    </ul>
  `
})
export class AppComponent {
  store = inject(TodoStore)
  value = ''
  add(){ if(this.value.trim()){ this.store.add(this.value.trim()); this.value='' } }
}
