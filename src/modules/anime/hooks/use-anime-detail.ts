import { useQuery } from '@tanstack/react-query'

import { animeKeys } from '@/modules/anime/hooks/query-keys'
import { fetchAnimeById } from '@/modules/anime/services/anime.service'

export const useAnimeDetail = (id: number | null) =>
  useQuery({
    queryKey: animeKeys.detail(id ?? 0),
    queryFn: () => {
      if (id === null) throw new Error('Anime no valido.')
      return fetchAnimeById(id)
    },
    enabled: id !== null,
  })
