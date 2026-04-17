export interface SkeletonProps {
  className?: string
}

export const Skeleton = ({ className = '' }: SkeletonProps) => (
  <div
    className={[
      'animate-pulse rounded-2xl bg-gradient-to-r from-white/5 via-white/10 to-white/5',
      className,
    ].join(' ')}
  />
)
