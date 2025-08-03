import { Routes } from '@angular/router';

export const loginRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
    },
    {
        path: 'register',
        loadComponent: () => import('./pages/register/register.component').then(m => m.RegisterComponent)
    },
    {
        path: 'forgot-password',
        loadComponent: () => import('./pages/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent)
    },
    {
        path: 'recovery',
        loadComponent: () => import('./pages/recovery/recovery.component').then(m => m.RecoveryComponent)
    },
    {
        path: '**',
        redirectTo: ''
    }
];
