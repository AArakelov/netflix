import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./movies-page.component').then((m) => m.MoviesPageComponent),
  },
];


