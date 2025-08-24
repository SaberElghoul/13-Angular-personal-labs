        import 'zone.js'
        import { bootstrapApplication } from '@angular/platform-browser'
        import { AppComponent } from './app/app.component'
        import { provideHttpClient, withInterceptors } from '@angular/common/http'
import { authInterceptor } from './app/app.component'
export const providers = [provideHttpClient(withInterceptors([authInterceptor]))]

        bootstrapApplication(AppComponent, {
          providers: [
            // providers from extras (if any)
          ]
        }).catch(err => console.error(err))
