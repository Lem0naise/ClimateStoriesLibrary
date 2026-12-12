import { useState } from 'react'

interface FilterGroupProps {
  label: string
  options: string[]
  selected: string[]
  toggle: (name: string) => void
  expanded: boolean
  onExpand: () => void
}

export default function FilterGroup({ label, options, selected, toggle, expanded, onExpand }: FilterGroupProps) {
  const [query, setQuery] = useState('')
  const filtered = options.filter(item => item.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <div className="border-b border-[var(--line)]">
      <button type="button" aria-expanded={expanded} onClick={onExpand}
        className="flex w-full items-center justify-between px-2 py-3 font-semibold hover:bg-[var(--tint)]">
        {label}{selected.length > 0 && ' (' + selected.length + ')'}
        <span aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>
      {expanded && (
        <div className="pb-3">
          <input type="search" aria-label={'Search ' + label.toLowerCase()}
            placeholder={'Search ' + label.toLowerCase() + '...'} value={query}
            onChange={event => setQuery(event.target.value)}
            className="w-full rounded-lg border border-[#74826e] px-3 py-2 mb-2 text-base" />
          <div className="max-h-52 overflow-y-auto p-1">
            {filtered.map(name => (
              <button key={name} type="button" aria-pressed={selected.includes(name)} onClick={() => toggle(name)}
                className="block w-full rounded-md text-left p-2 text-sm hover:bg-[var(--tint)] aria-pressed:bg-[var(--lightgreen)] aria-pressed:text-white">
                {name}
              </button>
            ))}
            {!filtered.length && <p className="text-sm">No matches</p>}
          </div>
        </div>
      )}
    </div>
  )
}
