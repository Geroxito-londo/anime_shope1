import { Link, useNavigate } from 'react-router-dom'

import {
  AnimeCard,
  AnimeCardSkeleton,
  Button,
  ErrorMessage,
  FilterChip,
  ListLayout,
  SearchBar,
} from '@/design'
import type { Anime, AnimeFilters } from '@/modules/anime'
import { useAnimeFilters, useAnimeList } from '@/modules/anime'
import { useFavorites } from '@/modules/favorites'

const STATUS_OPTIONS: Array<AnimeFilters['status']> = [
  'all',
  'Currently Airing',
  'Finished Airing',
  'Not yet aired',
]

const statusLabel = (status: AnimeFilters['status']) =>
  status === 'all' ? 'Todos' : status

export const AnimeListPage = () => {
  const navigate = useNavigate()
  const { draftQuery, filters, nextPage, prevPage, setGenreId, setQuery, setStatus } =
    useAnimeFilters()
  const { data, error, genres, isError, isFetching, isGenresLoading, isLoading, refetch } =
    useAnimeList(filters)
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const animeList = data?.data ?? []
  const pagination = data?.pagination

  const toggleFavorite = (anime: Anime) => {
    if (isFavorite(anime.mal_id)) {
      removeFavorite(anime.mal_id)
      return
    }

    addFavorite(anime)
  }

  return (
    <ListLayout
      title="Descubre tu próximo anime favorito"
      subtitle="Busca por nombre, filtra por estado o género y guarda títulos para revisarlos más tarde."
      actions={
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/70">Estado</p>
          <p className="mt-2">{isFetching ? 'Actualizando resultados...' : 'Catálogo listo para explorar'}</p>
          <Link className="mt-4 inline-flex text-cyan-200 hover:text-cyan-100" to="/favorites">
            Ver favoritos
          </Link>
        </div>
      }
    >
      <div className="space-y-6">
        <section className="rounded-[28px] border border-white/10 bg-slate-950/45 p-5">
          <SearchBar value={draftQuery} onChange={setQuery} placeholder="Busca por título..." />

          <div className="mt-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Estado</p>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((status) => (
                <FilterChip
                  key={status}
                  label={statusLabel(status)}
                  selected={filters.status === status}
                  onToggle={() => setStatus(status)}
                />
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Géneros</p>
            <div className="flex flex-wrap gap-2">
              <FilterChip
                label={isGenresLoading ? 'Cargando...' : 'Todos'}
                selected={filters.genreId === null}
                onToggle={() => setGenreId(null)}
              />
              {genres.map((genre) => (
                <FilterChip
                  key={genre.mal_id}
                  label={genre.name}
                  selected={filters.genreId === genre.mal_id}
                  onToggle={() => setGenreId(genre.mal_id)}
                />
              ))}
            </div>
          </div>
        </section>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <AnimeCardSkeleton key={index} />
            ))}
          </div>
        ) : isError ? (
          <ErrorMessage message={error.message} onRetry={() => void refetch()} />
        ) : animeList.length === 0 ? (
          <section className="rounded-[28px] border border-dashed border-white/15 bg-white/5 p-10 text-center">
            <p className="text-2xl font-semibold text-white">No encontramos resultados</p>
            <p className="mt-3 text-slate-300">Prueba con otro nombre, otro estado o cambia de género.</p>
          </section>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {animeList.map((anime) => (
              <AnimeCard
                key={anime.mal_id}
                anime={anime}
                isFavorite={isFavorite(anime.mal_id)}
                onSelect={(id) => navigate(`/anime/${id}`)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-white/10 bg-slate-950/45 p-5">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Paginación</p>
            <p className="mt-2 text-sm text-slate-200">
              Página {pagination?.current_page ?? filters.page}
              {pagination ? ` de ${pagination.last_visible_page}` : ''}
            </p>
          </div>

          <div className="flex gap-3">
            <Button variant="secondary" onClick={prevPage} disabled={filters.page === 1}>
              Anterior
            </Button>
            <Button variant="primary" onClick={nextPage} disabled={!pagination?.has_next_page}>
              Siguiente
            </Button>
          </div>
        </section>
      </div>
    </ListLayout>
  )
}
