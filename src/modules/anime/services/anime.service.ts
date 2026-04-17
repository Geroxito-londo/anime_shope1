import { apiClient } from '@/core/api/api-client'
import {
  ANIME_ENDPOINT,
  DEFAULT_PAGE_SIZE,
  GENRES_ENDPOINT,
} from '@/core/config/api.config'
import type { JikanPaginatedResponse } from '@/core/types/common'
import {
  animeDetailResponseSchema,
  animeListResponseSchema,
  genreListResponseSchema,
} from '@/modules/anime/schemas/anime.schema'
import type { Anime, AnimeFilters, AnimeStatus, Genre } from '@/modules/anime/types'

const statusParams: Record<AnimeStatus, string> = {
  'Currently Airing': 'airing',
  'Finished Airing': 'complete',
  'Not yet aired': 'upcoming',
}

const buildParams = (filters: AnimeFilters) => ({
  q: filters.query || undefined,
  genres: filters.genreId ?? undefined,
  status: filters.status === 'all' ? undefined : statusParams[filters.status],
  order_by: 'score',
  sort: 'desc',
  page: filters.page,
  limit: DEFAULT_PAGE_SIZE,
})

export const fetchAnimeList = async (
  filters: AnimeFilters,
): Promise<JikanPaginatedResponse<Anime>> => {
  const response = await apiClient.get(ANIME_ENDPOINT, {
    params: buildParams(filters),
  })

  return animeListResponseSchema.parse(response.data)
}

export const fetchAnimeById = async (id: number): Promise<Anime> => {
  const response = await apiClient.get(`${ANIME_ENDPOINT}/${id}`)
  return animeDetailResponseSchema.parse(response.data).data
}

export const fetchGenres = async (): Promise<Genre[]> => {
  const response = await apiClient.get(GENRES_ENDPOINT)
  return genreListResponseSchema.parse(response.data).data
}
