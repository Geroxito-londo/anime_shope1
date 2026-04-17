import type { PropsWithChildren, ReactNode } from 'react'
import { NavLink } from 'react-router-dom'

export interface ListLayoutProps extends PropsWithChildren {
  title: string
  subtitle: string
  actions?: ReactNode
}

export const ListLayout = ({
  actions,
  children,
  subtitle,
  title,
}: ListLayoutProps) => (
  <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_35%),linear-gradient(180deg,#020617_0%,#111827_55%,#020617_100%)] text-slate-100">
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="rounded-[32px] border border-white/10 bg-slate-950/50 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-cyan-300/70">
              AniScope
            </p>
            <p className="mt-2 text-sm text-slate-400">Explora, descubre y guarda tus favoritos.</p>
          </div>
          <nav className="flex gap-2 rounded-full bg-white/5 p-1">
            <NavLink className={({ isActive }) => isActive ? 'rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950' : 'rounded-full px-4 py-2 text-sm text-slate-300'} to="/">Explorar</NavLink>
            <NavLink className={({ isActive }) => isActive ? 'rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950' : 'rounded-full px-4 py-2 text-sm text-slate-300'} to="/favorites">Favoritos</NavLink>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-semibold tracking-tight text-white">{title}</h1>
            <p className="mt-3 text-base leading-7 text-slate-300">{subtitle}</p>
          </div>
          {actions}
        </div>
      </header>
      <main className="mt-8">{children}</main>
    </div>
  </div>
)
