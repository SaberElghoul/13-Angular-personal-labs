import { Injectable, signal } from '@angular/core'
import { BehaviorSubject } from 'rxjs'

@Injectable({ providedIn: 'root' })
export class TodoStore {
  #todos$ = new BehaviorSubject<string[]>(['learn signals'])
  readonly todos = signal(this.#todos$.value)

  add(item: string){
    const next = [...this.todos(), item]
    this.#todos$.next(next)
    this.todos.set(next)
  }
}
