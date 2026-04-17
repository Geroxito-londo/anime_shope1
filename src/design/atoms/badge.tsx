import type { AnimeSeason, AnimeStatus } from '@/modules/anime'

const statusClasses: Record<AnimeStatus, string> = {
  'Currently Airing': 'bg-emerald-500/15 text-emerald-200 ring-emerald-400/30',
  'Finished Airing': 'bg-slate-500/20 text-slate-200 ring-slate-300/20',
  'Not yet aired': 'bg-amber-500/15 text-amber-200 ring-amber-400/30',
}

type BadgeProps =
  | { variant: 'status'; value: AnimeStatus }
  | { variant: 'genre'; value: string }
  | { variant: 'season'; value: AnimeSeason }

const baseClass =
  'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 backdrop-blur'

const seasonLabel = (season: AnimeSeason) =>
  `${season.charAt(0).toUpperCase()}${season.slice(1)}`

export const Badge = (props: BadgeProps) => {
  if (props.variant === 'status') {
    return <span className={`${baseClass} ${statusClasses[props.value]}`}>{props.value}</span>
  }

  if (props.variant === 'season') {
    return (
      <span className={`${baseClass} bg-sky-500/15 text-sky-100 ring-sky-300/25`}>
        {seasonLabel(props.value)}
      </span>
    )
  }

  return (
    <span className={`${baseClass} bg-fuchsia-500/15 text-fuchsia-100 ring-fuchsia-300/25`}>
      {props.value}
    </span>
  )
}
