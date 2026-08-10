import { Routes } from '@angular/router';
import { Home } from './features/home/home.component';
import { Gym } from './features/gym/gym.component';
import { Running } from './features/running/running.component'
import { Dashboard } from './features/home/dashboard/dashboard.component';
import { Overview } from './features/home/overview/overview.component';
import { Login } from './features/auth/login/login.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    {
        path: 'login',
        title: 'Sign in | Training Track',
        component: Login,
    },
    {
        path: '',
        title: 'Training Track',
        component: Home,
        children: [
          {
            path: '',
            title: 'Training Track',
            component: Overview
          },
          {
            path: 'dashboard',
            title: 'Dashboard',
            component: Dashboard,
            canActivate: [authGuard]
          },
          {
            path: 'gym',
            title: 'Gym Track',
            component: Gym,
            canActivate: [authGuard]
          },
          {
            path: 'running',
            title: 'Running Track',
            component: Running,
            canActivate: [authGuard]
          },
        ]
    }
];
