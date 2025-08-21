import { Routes } from '@angular/router';
import { Dashboard } from './modules/dashboard/dashboard';
import { LinkList } from './modules/link/components/link-list/link-list';

export const routes: Routes = [
  {
    path: 'dashboard',
    // loadComponent: () => import('./modules/dashboard/dashboard')
    // .then(m => m.Dashboard)
    component: Dashboard,
  },
  {
    path: 'links',
    // loadComponent: () => import('./modules/links/links')
    // .then(m => m.Links)
    component: LinkList,
  },
];
