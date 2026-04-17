import { useState } from 'react'

import { useDebounce } from '@/core/hooks/use-debounce'
import type { AnimeFilters } from '@/modules/anime/types'

const INITIAL_FILTERS: AnimeFilters = {
  query: '',
  genreId: null,
  status: 'all',
  page: 1,
}

export const useAnimeFilters = () => {
  const [draftQuery, setDraftQuery] = useState(INITIAL_FILTERS.query)
  const [genreId, setGenreIdState] = useState<number | null>(INITIAL_FILTERS.genreId)
  const [status, setStatusState] = useState<AnimeFilters['status']>(INITIAL_FILTERS.status)
  const [page, setPageState] = useState(INITIAL_FILTERS.page)
  const debouncedQuery = useDebounce(draftQuery.trim(), 500)

  const filters: AnimeFilters = { query: debouncedQuery, genreId, status, page }

  const setQuery = (query: string) => {
    setDraftQuery(query)
    setPageState(1)
  }

  const setGenreId = (nextGenreId: number | null) => {
    setGenreIdState(nextGenreId)
    setPageState(1)
  }

  const setStatus = (nextStatus: AnimeFilters['status']) => {
    setStatusState(nextStatus)
    setPageState(1)
  }

  return {
    draftQuery,
    filters,
    setQuery,
    setGenreId,
    setStatus,
    nextPage: () => setPageState((current) => current + 1),
    prevPage: () => setPageState((current) => Math.max(1, current - 1)),
    setPage: (nextPage: number) => setPageState(Math.max(1, nextPage)),
  }
}
