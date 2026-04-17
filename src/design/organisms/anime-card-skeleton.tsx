import { Skeleton } from '@/design/atoms/skeleton'

export const AnimeCardSkeleton = () => (
  <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-4">
    <Skeleton className="h-72 w-full rounded-[24px]" />
    <div className="mt-4 space-y-3">
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-7 w-2/5 rounded-full" />
      <div className="flex gap-2">
        <Skeleton className="h-7 w-20 rounded-full" />
        <Skeleton className="h-7 w-20 rounded-full" />
      </div>
      <Skeleton className="h-11 w-full" />
    </div>
  </div>
)
