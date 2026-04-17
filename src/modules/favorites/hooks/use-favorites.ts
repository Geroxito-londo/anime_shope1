import { useEffect, useState } from 'react'

import { FAVORITES_STORAGE_KEY } from '@/core/config/api.config'
import type { Anime } from '@/modules/anime'
import type { FavoriteAnime } from '@/modules/favorites/types'

const isFavoriteAnime = (value: unknown): value is FavoriteAnime => {
  if (!value || typeof value !== 'object') return false
  const anime = value as Record<string, unknown>
  return typeof anime.mal_id === 'number' && typeof anime.title === 'string'
}

const readFavorites = (): FavoriteAnime[] => {
  const stored = window.localStorage.getItem(FAVORITES_STORAGE_KEY)
  if (!stored) return []

  try {
    const parsed: unknown = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed.filter(isFavoriteAnime) : []
  } catch {
    return []
  }
}

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<FavoriteAnime[]>(() => readFavorites())

  useEffect(() => {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  const addFavorite = (anime: Anime) => {
    setFavorites((current) =>
      current.some((item) => item.mal_id === anime.mal_id) ? current : [...current, anime],
    )
  }

  const removeFavorite = (id: number) => {
    setFavorites((current) => current.filter((item) => item.mal_id !== id))
  }

  const isFavorite = (id: number) =>
    favorites.some((item) => item.mal_id === id)

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    clearFavorites: () => setFavorites([]),
  }
}
