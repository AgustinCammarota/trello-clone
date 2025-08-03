import { Routes } from '@angular/router';
import { redirectGuard } from "./guards/redirect.guard";
import { authGuard } from "./guards/auth.guard";
import { boardRoutes } from "./domains/board/board.routes";
import { loginRoutes } from "./domains/login/login.routes";

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./domains/login/layout/login-layout.component').then(m => m.LoginLayoutComponent),
        children: loginRoutes,
        canActivate: [redirectGuard]
    },
    {
        path: '',
        loadComponent: () => import('./domains/board/layout/board-layout.component').then(m => m.BoardLayoutComponent),
        children: boardRoutes,
        canActivate: [authGuard]
    },
    {
        path: '**',
        redirectTo: 'login'
    }
];
