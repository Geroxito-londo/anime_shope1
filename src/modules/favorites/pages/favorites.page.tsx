import { Link, useNavigate } from 'react-router-dom'

import { AnimeCard, Button, ListLayout } from '@/design'
import { useFavorites } from '@/modules/favorites'

export const FavoritesPage = () => {
  const navigate = useNavigate()
  const { clearFavorites, favorites, isFavorite, removeFavorite } = useFavorites()

  return (
    <ListLayout
      title="Tu colección favorita"
      subtitle="Guarda anime para revisarlo luego y tener una selección rápida durante el examen."
      actions={
        favorites.length > 0 ? (
          <Button variant="secondary" onClick={clearFavorites}>
            Limpiar favoritos
          </Button>
        ) : (
          <Link className="rounded-2xl bg-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950" to="/">
            Explorar ahora
          </Link>
        )
      }
    >
      {favorites.length === 0 ? (
        <section className="rounded-[28px] border border-dashed border-white/15 bg-white/5 p-10 text-center">
          <p className="text-2xl font-semibold text-white">Todavía no tienes favoritos</p>
          <p className="mt-3 text-slate-300">Agrega títulos desde el listado o desde el detalle.</p>
          <Link className="mt-5 inline-flex text-cyan-200 hover:text-cyan-100" to="/">
            Ir a explorar animes
          </Link>
        </section>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {favorites.map((anime) => (
            <AnimeCard
              key={anime.mal_id}
              anime={anime}
              isFavorite={isFavorite(anime.mal_id)}
              onSelect={(id) => navigate(`/anime/${id}`)}
              onToggleFavorite={() => removeFavorite(anime.mal_id)}
            />
          ))}
        </div>
      )}
    </ListLayout>
  )
}
