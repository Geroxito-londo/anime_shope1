import { z } from 'zod'

const animeStatusSchema = z.enum([
  'Currently Airing',
  'Finished Airing',
  'Not yet aired',
])

const animeSeasonSchema = z.enum(['spring', 'summer', 'fall', 'winter'])

const genreSchema = z.object({
  mal_id: z.number(),
  name: z.string(),
})

const animeSchema = z.object({
  mal_id: z.number(),
  title: z.string(),
  title_english: z.string().nullable(),
  title_japanese: z.string().nullable(),
  images: z.object({
    jpg: z.object({
      image_url: z.string().min(1),
      large_image_url: z.string().min(1),
    }),
  }),
  status: animeStatusSchema,
  score: z.number().nullable(),
  episodes: z.number().nullable(),
  synopsis: z.string().nullable(),
  genres: z.array(genreSchema),
  season: animeSeasonSchema.nullable(),
  year: z.number().nullable(),
})

const paginationSchema = z.object({
  last_visible_page: z.number(),
  has_next_page: z.boolean(),
  current_page: z.number(),
  items: z.object({
    count: z.number(),
    total: z.number(),
    per_page: z.number(),
  }),
})

export const animeListResponseSchema = z.object({
  pagination: paginationSchema,
  data: z.array(animeSchema),
})

export const animeDetailResponseSchema = z.object({
  data: animeSchema,
})

export const genreListResponseSchema = z.object({
  data: z.array(genreSchema),
})

export type AnimeEntity = z.infer<typeof animeSchema>
export type AnimeListResponse = z.infer<typeof animeListResponseSchema>
export type AnimeDetailResponse = z.infer<typeof animeDetailResponseSchema>
export type GenreListResponse = z.infer<typeof genreListResponseSchema>
