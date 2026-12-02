import type { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { AuthLayout } from './layouts/auth-layout/auth-layout';

export const routes: Routes = [
    {
        path: 'login',
        component: AuthLayout,
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./features/auth/login/login')
                        .then(m => m.Login),
            },
        ],
    },
    {
        path: 'register',
        component: AuthLayout,
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./features/auth/register/register')
                        .then(m => m.Register),
            },
        ],
    },
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: 'blog',
                loadChildren: () =>
                    import('./features/blog/routes')
                        .then(m => m.POST_ROUTES),
            },
            {
                path: '',
                loadChildren: () =>
                    import('./features/product/routes')
                        .then(m => m.PRODUCT_ROUTES),
            },
        ],
    },
];

//
// export const routes: Routes = [
//     // Auth Layout
//     {
//         path: 'login',
//         component: AuthLayout,
//         children: [
//             {
//                 path: '',
//                 loadComponent: () =>
//                     import('./features/auth/login/login')
//                         .then(m => m.Login),
//             },
//         ],
//     },
//     {
//         path: 'register',
//         component: AuthLayout,
//         children: [
//             {
//                 path: '',
//                 loadComponent: () =>
//                     import('./features/auth/register/register')
//                         .then(m => m.Register),
//             },
//         ],
//     },
//
//     // Main Layout
//     {
//         path: '',
//         component: MainLayout,
//         children: [
//             // Home
//             // {
//             //     path: '',
//             //     pathMatch: 'full',
//             //     loadComponent: () =>
//             //         import('./features/home/home')
//             //             .then(m => m.Home),
//             // },
//
//             // Product
//             {
//                 path: '',
//                 loadChildren: () =>
//                     import('./features/product/routes')
//                         .then(m => m.PRODUCT_ROUTES),
//             },
//
//             // Blog
//             {
//                 path: 'blog',
//                 loadChildren: () =>
//                     import('./features/blog/routes')
//                         .then(m => m.POST_ROUTES),
//             },
//         ],
//     },
//
//     // Not Found
//     {
//         path: '**',
//         redirectTo: '',
//     },
// ];
