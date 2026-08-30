import type { LanguageDef } from '../lib/languages'
import { IconDownload, IconMoon, IconPlay, IconReset, IconSun } from './Icons'
import { LanguagePicker } from './LanguagePicker'

interface HeaderProps {
  lang: LanguageDef
  onLangChange: (id: string) => void
  theme: 'dark' | 'light'
  onThemeToggle: () => void
  running: boolean
  onRun: () => void
  onReset: () => void
  onDownload: () => void
}

export function Header({
  lang,
  onLangChange,
  theme,
  onThemeToggle,
  running,
  onRun,
  onReset,
  onDownload,
}: HeaderProps) {
  return (
    <header className="header">
      <div className="brand">
        <span className="brand-mark">{'</>'}</span>
        <span className="brand-name">CodeOnline</span>
        <span className="brand-tag">20+ languages</span>
      </div>

      <LanguagePicker value={lang.id} onChange={onLangChange} />

      <span className="spacer" />

      <button
        type="button"
        className="btn btn-ghost btn-icon"
        onClick={onReset}
        title={`Reset ${lang.name} to starter template`}
      >
        <IconReset />
      </button>
      <button
        type="button"
        className="btn btn-ghost btn-icon"
        onClick={onDownload}
        title={`Download as main.${lang.ext}`}
      >
        <IconDownload />
      </button>
      <button
        type="button"
        className="btn btn-ghost btn-icon"
        onClick={onThemeToggle}
        title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      >
        {theme === 'dark' ? <IconSun /> : <IconMoon />}
      </button>
      <button type="button" className="btn btn-primary" onClick={onRun} disabled={running}>
        {running ? <span className="spinner" /> : <IconPlay size={13} />}
        {running ? 'Running…' : 'Run'}
        {!running && (
          <span className="kbd" style={{ opacity: 0.85 }}>
            ⌘⏎
          </span>
        )}
      </button>
    </header>
  )
}
