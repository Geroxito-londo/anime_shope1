import { forwardRef, type InputHTMLAttributes } from 'react'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className = '', ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      className={[
        'h-12 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4',
        'text-sm text-slate-100 outline-none placeholder:text-slate-400',
        'transition focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/20',
        className,
      ].join(' ')}
      {...props}
    />
  )
})
