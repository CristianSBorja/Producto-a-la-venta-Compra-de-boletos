// c:\Users\lobo_\WEB2025\ANGULAR\tp3-angular2025\src\app\app.routes.ts
import { Routes } from '@angular/router'; // Solo necesitas importar Routes
import { Punto1Component } from './components/punto1/punto1.component';
import { Punto2Component } from './components/punto2/punto2.component';
import { Punto3Component } from './components/punto3/punto3.component';
import { Punto4Component } from './components/punto4/punto4.component';

// Exporta únicamente la constante con las rutas
export const routes: Routes = [
  { path: 'punto1', component: Punto1Component },
  { path: 'punto2', component: Punto2Component },
  { path: 'punto3', component: Punto3Component },
  { path: 'punto4', component: Punto4Component },
  { path: '', redirectTo: '/punto1', pathMatch: 'full' }, // Ruta por defecto
];


