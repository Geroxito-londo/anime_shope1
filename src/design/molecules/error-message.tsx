import { Button } from '@/design/atoms/button'

export interface ErrorMessageProps {
  message: string
  onRetry?: () => void
}

export const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => (
  <div className="rounded-3xl border border-rose-400/20 bg-rose-500/10 p-6 text-rose-100">
    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-200/80">
      Algo salió mal
    </p>
    <p className="mt-3 text-sm leading-6 text-rose-50/90">{message}</p>
    {onRetry ? (
      <Button className="mt-5" variant="secondary" onClick={onRetry}>
        Reintentar
      </Button>
    ) : null}
  </div>
)
