        import 'zone.js'
        import { bootstrapApplication } from '@angular/platform-browser'
        import { AppComponent } from './app/app.component'
        import { provideRouter } from '@angular/router'
import { routes } from './app/routes'
export const providers = [provideRouter(routes)]

        bootstrapApplication(AppComponent, {
          providers: [
            // providers from extras (if any)
          ]
        }).catch(err => console.error(err))
