import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Projects } from './pages/projects/projects';
import { Skills } from './pages/skills/skills';

// Cada ruta actualiza el título de la pestaña al cambiar de página.
export const routes: Routes = [
  { path: '', component: Home, title: 'Jaime Salazar | Portafolio' },
  { path: 'about', component: About, title: 'Sobre mí | Jaime Salazar' },
  { path: 'skills', component: Skills, title: 'Habilidades | Jaime Salazar' },
  { path: 'projects', component: Projects, title: 'Proyectos | Jaime Salazar' },
  { path: 'contact', component: Contact, title: 'Contacto | Jaime Salazar' },
];
