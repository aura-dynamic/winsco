import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

const langChildren: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/home/pages/home-page.component').then((m) => m.HomePageComponent),
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./features/about/pages/about-page.component').then((m) => m.AboutPageComponent),
  },
  {
    path: 'services',
    loadComponent: () =>
      import('./features/services/pages/services-page.component').then(
        (m) => m.ServicesPageComponent,
      ),
  },
  {
    path: 'quality-standards',
    loadComponent: () =>
      import('./features/quality/pages/quality-page.component').then((m) => m.QualityPageComponent),
  },
  {
    path: 'contact',
    loadChildren: () =>
      import('./features/contact/contact.routes').then((m) => m.CONTACT_ROUTES),
  },
  {
    path: '**',
    redirectTo: '',
  },
];

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'en' },
  { path: 'en', component: MainLayoutComponent, children: langChildren },
  { path: 'ar', component: MainLayoutComponent, children: langChildren },
  { path: '**', redirectTo: 'en' },
];
