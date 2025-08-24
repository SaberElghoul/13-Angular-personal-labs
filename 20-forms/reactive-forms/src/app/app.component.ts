import { Component } from '@angular/core'
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <h2>Reactive Forms</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>Email <input formControlName="email" /></label>
      <div *ngIf="form.controls.email.invalid && form.controls.email.touched">
        Invalid email
      </div>
      <label>Password <input type="password" formControlName="password" /></label>
      <button [disabled]="form.invalid">Submit</button>
    </form>
    <pre>{{ form.value | json }}</pre>
  `
})
export class AppComponent {
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  })
  constructor(private fb: FormBuilder){}
  submit(){ console.log(this.form.value) }
}
