import 'zone.js'
import { bootstrapApplication } from '@angular/platform-browser'
import { AppComponent } from './app/app.component'

bootstrapApplication(AppComponent, {
  providers: [
    // providers from extras (if any)
  ]
}).catch(err => console.error(err))
