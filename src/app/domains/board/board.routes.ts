import { Routes } from '@angular/router';
import {authGuard} from "../../guards/auth.guard";

export const boardRoutes: Routes = [
    {
        path: 'boards',
        loadComponent: () => import('../board/pages/boards/boards.component').then(m => m.BoardsComponent),
        canActivate: [authGuard]
    },
    {
        path: 'users',
        loadComponent: () => import('../board//pages/users/users.component').then(m => m.UsersComponent),
        canActivate: [authGuard]
    },
    {
        path: 'scroll',
        loadComponent: () => import('../board/pages/scroll/scroll.component').then(m => m.ScrollComponent),
        canActivate: [authGuard]
    },
    {
        path: 'table',
        loadComponent: () => import('../board/pages/table/table.component').then(m => m.TableComponent),
        canActivate: [authGuard]
    },
    {
      path: 'board/:id',
      loadComponent: () => import('../board/pages/detail-board/detail-board.component').then(m => m.DetailBoardComponent),
      canActivate: [authGuard]
    },
    {
        path: '**',
        redirectTo: 'boards'
    }
];
