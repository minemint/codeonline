import { useEffect, useState } from 'react'
import type { ConsoleEntry } from '../lib/webPreview'
import { buildPreviewDoc } from '../lib/webPreview'
import type { WebFiles } from '../lib/languages'

interface WebPreviewProps {
  files: WebFiles
  /** Bumping this key reloads the iframe (used by the Run button). */
  reloadKey: number
  entries: ConsoleEntry[]
  onClearConsole: () => void
}

const LIVE_DEBOUNCE_MS = 500

export function WebPreview({ files, reloadKey, entries, onClearConsole }: WebPreviewProps) {
  // Debounce recomposing the document so typing doesn't reload the iframe
  // on every keystroke; each new document also starts a fresh console.
  const [doc, setDoc] = useState(() => buildPreviewDoc(files))
  useEffect(() => {
    const timer = setTimeout(() => {
      setDoc(buildPreviewDoc(files))
      onClearConsole()
    }, LIVE_DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [files, onClearConsole])

  return (
    <section className="pane" aria-label="Preview">
      <div className="pane-header">
        <span className="pane-title">Preview</span>
        <span className="status-chip ok">live</span>
        <span className="spacer" />
      </div>

      <div className="pane-body">
        <iframe
          key={reloadKey}
          className="preview-frame"
          title="Web preview"
          sandbox="allow-scripts allow-forms allow-modals allow-popups"
          srcDoc={doc}
        />

        <div className="console-pane">
          <div className="pane-header">
            <span className="pane-title">Console</span>
            <span className="spacer" />
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onClearConsole}
              disabled={entries.length === 0}
            >
              Clear
            </button>
          </div>
          <div className="console-body">
            {entries.length === 0 ? (
              <span style={{ color: 'var(--text-faint)' }}>console.log output appears here</span>
            ) : (
              entries.map((entry, i) => (
                <div key={i} className={`console-entry ${entry.level}`}>
                  {entry.text}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
