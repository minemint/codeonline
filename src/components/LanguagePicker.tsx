import { useEffect, useMemo, useRef, useState } from 'react'
import { LANGUAGES } from '../lib/languages'
import { IconChevronDown, IconSearch } from './Icons'

interface LanguagePickerProps {
  value: string
  onChange: (id: string) => void
}

const GROUPS: Array<{ label: string; category: 'frontend' | 'backend' }> = [
  { label: 'Frontend', category: 'frontend' },
  { label: 'Backend & general', category: 'backend' },
]

export function LanguagePicker({ value, onChange }: LanguagePickerProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const rootRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  const current = LANGUAGES.find((l) => l.id === value) ?? LANGUAGES[0]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return LANGUAGES
    const scored = LANGUAGES.map((l) => {
      const name = l.name.toLowerCase()
      let score = -1
      if (name.startsWith(q)) score = 0
      else if (name.includes(q)) score = 1
      else if (l.id.includes(q)) score = 2
      else if ((l.version ?? '').toLowerCase().includes(q)) score = 3
      return { lang: l, score }
    })
    return scored
      .filter((s) => s.score >= 0)
      .sort((a, b) => a.score - b.score)
      .map((s) => s.lang)
  }, [query])

  useEffect(() => {
    if (!open) return

    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKey)
    searchRef.current?.focus()
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const pick = (id: string) => {
    onChange(id)
    setOpen(false)
    setQuery('')
  }

  return (
    <div className={`lang-picker${open ? ' open' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="lang-picker-trigger"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        title="Choose language"
      >
        <span className="dot" style={{ background: current.color }} />
        {current.name}
        <IconChevronDown size={14} className="chevron" />
      </button>

      {open && (
        <div className="lang-picker-menu" role="listbox">
          <div className="lang-search">
            <input
              ref={searchRef}
              type="text"
              placeholder="Search languages..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="lang-list">
            {GROUPS.map(({ label, category }) => {
              const items = filtered.filter((l) => l.category === category)
              if (items.length === 0) return null
              return (
                <div key={category}>
                  <div className="lang-group-label">{label}</div>
                  {items.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      role="option"
                      aria-selected={l.id === value}
                      className={`lang-option${l.id === value ? ' active' : ''}`}
                      onClick={() => pick(l.id)}
                    >
                      <span className="dot" style={{ background: l.color }} />
                      {l.name}
                      {l.version && <span className="lang-version">{l.version}</span>}
                    </button>
                  ))}
                </div>
              )
            })}
            {filtered.length === 0 && (
              <div className="lang-empty">
                <IconSearch size={14} /> No language matches “{query}”
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
