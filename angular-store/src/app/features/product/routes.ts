import type { Routes } from '@angular/router';

export const PRODUCT_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./pages/archive-product/archive-product')
            .then(m => m.ArchiveProduct),
    },
    {
        path: ':slug',
        loadComponent: () =>
            import('./pages/single-product/single-product')
            .then(m => m.SingleProduct),
    },
];