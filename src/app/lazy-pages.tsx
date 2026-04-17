import { lazy } from 'react'

export const AnimeListPageLazy = lazy(async () => {
  const module = await import('@/modules/anime')
  return { default: module.AnimeListPage }
})

export const AnimeDetailPageLazy = lazy(async () => {
  const module = await import('@/modules/anime')
  return { default: module.AnimeDetailPage }
})

export const FavoritesPageLazy = lazy(async () => {
  const module = await import('@/modules/favorites')
  return { default: module.FavoritesPage }
})
