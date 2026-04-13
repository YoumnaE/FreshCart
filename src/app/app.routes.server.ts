import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'login',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'register',
    renderMode: RenderMode.Prerender
  },
  
  // 2. Dynamic routes MUST use Server mode to avoid the build error
  {
    path: 'details/:id/:slug',
    renderMode: RenderMode.Server
  },
  {
    path: 'subcategories/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'checkout/:id',
    renderMode: RenderMode.Server
  },

  // 3. Default for everything else (Home, Shop, etc.)
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
