export interface FilterChipProps {
  label: string
  selected: boolean
  onToggle: () => void
}

export const FilterChip = ({ label, selected, onToggle }: FilterChipProps) => (
  <button
    type="button"
    onClick={onToggle}
    className={[
      'rounded-full border px-4 py-2 text-sm font-medium transition',
      selected
        ? 'border-cyan-300/50 bg-cyan-300 text-slate-950'
        : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10',
    ].join(' ')}
  >
    {label}
  </button>
)
