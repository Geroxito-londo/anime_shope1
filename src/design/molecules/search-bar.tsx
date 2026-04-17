import { Input } from '@/design/atoms/input'

export interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export const SearchBar = ({
  value,
  onChange,
  placeholder = 'Buscar anime...',
}: SearchBarProps) => (
  <div className="relative">
    <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400">
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeWidth="2" d="m21 21-4.35-4.35M17 10.5A6.5 6.5 0 1 1 4 10.5a6.5 6.5 0 0 1 13 0Z" />
      </svg>
    </div>
    <Input
      className="pl-11"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
    />
  </div>
)
