import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'publicacion/nueva',
    loadComponent: () =>
      import('./publicacion-form/publicacion-form.page').then(
        (m) => m.PublicacionFormPage
      ),
  },
];