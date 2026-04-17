import type { KeyboardEvent } from 'react'

import { Badge } from '@/design/atoms/badge'
import { Button } from '@/design/atoms/button'
import type { Anime } from '@/modules/anime'

export interface AnimeCardProps {
  anime: Anime
  onSelect: (id: number) => void
  isFavorite: boolean
  onToggleFavorite: (anime: Anime) => void
}

const HeartIcon = ({ filled }: { filled: boolean }) => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'}>
    <path
      d="m12 21-1.45-1.32C5.4 15.03 2 11.9 2 8.05 2 4.92 4.42 2.5 7.55 2.5c1.77 0 3.46.82 4.45 2.1A5.85 5.85 0 0 1 16.45 2.5C19.58 2.5 22 4.92 22 8.05c0 3.85-3.4 6.98-8.55 11.63L12 21Z"
      stroke="currentColor"
      strokeWidth="1.8"
    />
  </svg>
)

export const AnimeCard = ({
  anime,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: AnimeCardProps) => {
  const triggerOpen = () => onSelect(anime.mal_id)
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      triggerOpen()
    }
  }

  return (
    <article
      className="group rounded-[28px] border border-white/10 bg-slate-900/70 p-4 shadow-2xl shadow-slate-950/30 transition hover:-translate-y-1 hover:border-cyan-300/30"
      onClick={triggerOpen}
      onKeyDown={onKeyDown}
      role="button"
      tabIndex={0}
    >
      <div className="relative overflow-hidden rounded-[24px]">
        <img
          src={anime.images.jpg.large_image_url || anime.images.jpg.image_url}
          alt={anime.title}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onToggleFavorite(anime)
          }}
          className={[
            'absolute right-3 top-3 rounded-full p-2 transition',
            isFavorite ? 'bg-rose-500 text-white' : 'bg-slate-950/70 text-slate-200',
          ].join(' ')}
          aria-label="Alternar favorito"
        >
          <HeartIcon filled={isFavorite} />
        </button>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-white">{anime.title}</h3>
            <p className="text-sm text-slate-400">{anime.title_english || 'Sin título alterno'}</p>
          </div>
          <div className="rounded-2xl bg-cyan-300/15 px-3 py-2 text-right text-cyan-100">
            <p className="text-[11px] uppercase tracking-[0.2em]">Score</p>
            <p className="text-lg font-bold">{anime.score ?? 'N/A'}</p>
          </div>
        </div>

        <Badge variant="status" value={anime.status} />

        <div className="flex flex-wrap gap-2">
          {anime.genres.slice(0, 3).map((genre) => (
            <Badge key={genre.mal_id} variant="genre" value={genre.name} />
          ))}
        </div>

        <Button className="w-full" variant="secondary">
          Ver detalle
        </Button>
      </div>
    </article>
  )
}
