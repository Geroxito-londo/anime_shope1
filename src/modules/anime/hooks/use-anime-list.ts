import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { animeKeys } from '@/modules/anime/hooks/query-keys'
import { fetchAnimeList, fetchGenres } from '@/modules/anime/services/anime.service'
import type { AnimeFilters } from '@/modules/anime/types'

export const useAnimeList = (filters: AnimeFilters) => {
  const listQuery = useQuery({
    queryKey: animeKeys.list(filters),
    queryFn: () => fetchAnimeList(filters),
    placeholderData: keepPreviousData,
  })

  const genresQuery = useQuery({
    queryKey: animeKeys.genres(),
    queryFn: fetchGenres,
  })

  return {
    ...listQuery,
    genres: genresQuery.data ?? [],
    isGenresLoading: genresQuery.isLoading,
  }
}
