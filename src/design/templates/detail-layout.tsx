import type { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'

export interface DetailLayoutProps extends PropsWithChildren {
  title: string
}

export const DetailLayout = ({ children, title }: DetailLayoutProps) => (
  <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(244,114,182,0.16),_transparent_30%),linear-gradient(180deg,#020617_0%,#0f172a_50%,#020617_100%)] text-slate-100">
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="rounded-[32px] border border-white/10 bg-slate-950/55 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-fuchsia-300/70">
              AniScope
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-white">{title}</h1>
          </div>
          <div className="flex gap-3">
            <Link className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/20" to="/">Volver</Link>
            <Link className="rounded-2xl bg-fuchsia-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-fuchsia-300" to="/favorites">Favoritos</Link>
          </div>
        </div>
      </header>
      <main className="mt-8">{children}</main>
    </div>
  </div>
)
