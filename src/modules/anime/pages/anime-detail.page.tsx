import { Badge, Button, DetailLayout, ErrorMessage, Skeleton } from '@/design'
import { useAnimeDetail } from '@/modules/anime'
import { useFavorites } from '@/modules/favorites'
import { useParams } from 'react-router-dom'

const DetailSkeleton = () => (
  <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
    <Skeleton className="h-[480px] w-full rounded-[28px]" />
    <div className="space-y-4">
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="h-5 w-1/2" />
      <div className="flex gap-2">
        <Skeleton className="h-7 w-28 rounded-full" />
        <Skeleton className="h-7 w-24 rounded-full" />
      </div>
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-24 w-full" />
    </div>
  </div>
)

export const AnimeDetailPage = () => {
  const { id } = useParams()
  const parsedId = Number(id)
  const animeId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const { data, error, isError, isLoading, refetch } = useAnimeDetail(animeId)

  if (animeId === null) {
    return (
      <DetailLayout title="Detalle de anime">
        <ErrorMessage message="El identificador del anime no es válido." />
      </DetailLayout>
    )
  }

  if (isLoading) {
    return (
      <DetailLayout title="Cargando detalle">
        <DetailSkeleton />
      </DetailLayout>
    )
  }

  if (isError || !data) {
    return (
      <DetailLayout title="Detalle de anime">
        <ErrorMessage
          message={error?.message ?? 'No fue posible cargar el detalle.'}
          onRetry={() => void refetch()}
        />
      </DetailLayout>
    )
  }

  const favorite = isFavorite(data.mal_id)

  return (
    <DetailLayout title={data.title}>
      <section className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/45 p-3">
          <img
            src={data.images.jpg.large_image_url || data.images.jpg.image_url}
            alt={data.title}
            className="h-full w-full rounded-[24px] object-cover"
          />
        </div>

        <div className="rounded-[28px] border border-white/10 bg-slate-950/45 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-300/70">Ficha completa</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">{data.title_japanese || data.title}</h2>
              <p className="mt-2 text-base text-slate-300">{data.title_english || 'Sin título en inglés'}</p>
            </div>
            <Button
              variant={favorite ? 'secondary' : 'primary'}
              onClick={() => (favorite ? removeFavorite(data.mal_id) : addFavorite(data))}
            >
              {favorite ? 'Quitar favorito' : 'Guardar favorito'}
            </Button>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Badge variant="status" value={data.status} />
            {data.season ? <Badge variant="season" value={data.season} /> : null}
            {data.genres.map((genre) => (
              <Badge key={genre.mal_id} variant="genre" value={genre.name} />
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-white/5 p-4"><p className="text-xs uppercase tracking-[0.3em] text-slate-400">Score</p><p className="mt-2 text-2xl font-semibold">{data.score ?? 'N/A'}</p></div>
            <div className="rounded-3xl bg-white/5 p-4"><p className="text-xs uppercase tracking-[0.3em] text-slate-400">Episodios</p><p className="mt-2 text-2xl font-semibold">{data.episodes ?? 'N/A'}</p></div>
            <div className="rounded-3xl bg-white/5 p-4"><p className="text-xs uppercase tracking-[0.3em] text-slate-400">Temporada</p><p className="mt-2 text-2xl font-semibold">{data.year ?? 'N/A'}</p></div>
          </div>

          <article className="mt-6 rounded-[28px] bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Sinopsis</p>
            <p className="mt-4 text-sm leading-7 text-slate-200">
              {data.synopsis || 'Este anime no trae sinopsis disponible en la API.'}
            </p>
          </article>
        </div>
      </section>
    </DetailLayout>
  )
}
