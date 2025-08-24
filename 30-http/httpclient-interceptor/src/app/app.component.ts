import { Component, inject } from '@angular/core'
import { HttpClientModule, HttpClient, HttpInterceptorFn, HTTP_INTERCEPTORS } from '@angular/common/http'
import { JsonPipe } from '@angular/common'

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const cloned = req.clone({ setHeaders: { 'X-Demo': 'AngularLab' } })
  return next(cloned)
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HttpClientModule, JsonPipe],
  template: `
    <h2>HTTP Client + Interceptor</h2>
    <button (click)="load()">Load TODO</button>
    <pre>{{ data | json }}</pre>
  `
})
export class AppComponent {
  #http = inject(HttpClient)
  data: any
  load(){
    this.#http.get('https://jsonplaceholder.typicode.com/todos/1').subscribe(r => this.data = r)
  }
}
