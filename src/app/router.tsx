import { Suspense, type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router-dom'

import {
  AnimeDetailPageLazy,
  AnimeListPageLazy,
  FavoritesPageLazy,
} from '@/app/lazy-pages'

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-200">
    Cargando AniScope...
  </div>
)

const withSuspense = (node: ReactNode) => (
  <Suspense fallback={<PageLoader />}>{node}</Suspense>
)

export const router = createBrowserRouter([
  { path: '/', element: withSuspense(<AnimeListPageLazy />) },
  { path: '/anime/:id', element: withSuspense(<AnimeDetailPageLazy />) },
  { path: '/favorites', element: withSuspense(<FavoritesPageLazy />) },
  { path: '*', element: withSuspense(<AnimeListPageLazy />) },
])
