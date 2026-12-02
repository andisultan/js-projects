import type { Routes } from '@angular/router';

export const POST_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/archive-blog/archive-blog')
        .then((m) => m.ArchiveBlog),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/single-blog/single-blog')
        .then((m) => m.SingleBlog),
  },
];
