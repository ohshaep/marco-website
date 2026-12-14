// types/router.d.ts
import 'vue-router';

export {};

declare module 'vue-router' {
  interface RouteMeta {
    title?: string;
    nav?: boolean;
    order?: number;
  }
}

declare global {
  interface RouteMeta {
    title: string;
    isExternal?: boolean;
  }

  interface RouteItem {
    path: string;
    name: string;
    meta: RouteMeta;
    children?: RouteItem[];
  }
}
