// En main.ts (o similar)
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router'; // Importa provideRouter
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes'; // Importa tus rutas

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes) // Provee las rutas aquí
    // Otros providers globales si los necesitas (ej: provideHttpClient())
  ]
}).catch(err => console.error(err));
