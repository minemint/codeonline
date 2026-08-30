import { useState } from 'react'
import type { RunResult } from '../lib/wandbox'
import { IconCheck, IconChevronDown, IconCopy } from './Icons'

interface OutputPanelProps {
  result: RunResult | null
  running: boolean
  error: string | null
  elapsedMs: number | null
  stdin: string
  onStdinChange: (value: string) => void
  onRetry: () => void
  onClear: () => void
}

export function OutputPanel({
  result,
  running,
  error,
  elapsedMs,
  stdin,
  onStdinChange,
  onRetry,
  onClear,
}: OutputPanelProps) {
  const [stdinOpen, setStdinOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyOutput = async () => {
    if (!result) return
    const text = [result.compileOutput, result.stdout, result.stderr].filter(Boolean).join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch {
      /* clipboard unavailable — ignore */
    }
  }

  return (
    <section className="pane" aria-label="Output">
      <div className="pane-header">
        <span className="pane-title">Output</span>
        <span className="output-toolbar">
          {running ? (
            <span className="status-chip muted">
              <span className="spinner" /> Running
            </span>
          ) : result ? (
            <>
              <span className={`status-chip ${result.ok ? 'ok' : 'fail'}`}>
                {result.ok ? 'Success' : result.compileOutput && !result.stderr ? 'Build failed' : 'Error'}
              </span>
              {result.signal && <span className="status-chip fail">signal {result.signal}</span>}
              {elapsedMs != null && <span className="time-chip">{(elapsedMs / 1000).toFixed(2)}s</span>}
            </>
          ) : null}
        </span>
        <span className="spacer" />
        {result && !running && (
          <button type="button" className="btn btn-ghost btn-icon" onClick={copyOutput} title="Copy output">
            {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
          </button>
        )}
        <button
          type="button"
          className="btn btn-ghost"
          onClick={onClear}
          disabled={!result && !error}
          title="Clear output"
        >
          Clear
        </button>
      </div>

      <div className="pane-body">
        {error ? (
          <div className="error-card" role="alert">
            <span>{error}</span>
            <button type="button" className="btn" onClick={onRetry}>
              Retry
            </button>
          </div>
        ) : running ? (
          <div className="empty-state">
            <span className="spinner" />
            <span className="hint">Executing on Wandbox…</span>
          </div>
        ) : result ? (
          <div className="output" aria-live="polite">
            {result.compileOutput && (
              <div className="section">
                <div className="output-label">Compiler</div>
                <span className="stream-compile">{result.compileOutput}</span>
              </div>
            )}
            {result.stdout && (
              <div className="section">
                <div className="output-label">stdout</div>
                <span className="stream-stdout">{result.stdout}</span>
              </div>
            )}
            {result.stderr && (
              <div className="section">
                <div className="output-label">stderr</div>
                <span className="stream-stderr">{result.stderr}</span>
              </div>
            )}
            {result.ok && !result.stdout && !result.stderr && !result.compileOutput && (
              <span className="stream-stdout" style={{ color: 'var(--text-faint)' }}>
                (no output)
              </span>
            )}
          </div>
        ) : (
          <div className="empty-state">
            <span className="glyph">$ _</span>
            <span className="hint">
              Press <span className="kbd">Ctrl</span>+<span className="kbd">Enter</span> or click Run to execute
            </span>
          </div>
        )}

        <div className={`stdin${stdinOpen ? ' open' : ''}`}>
          <button
            type="button"
            className="stdin-header"
            onClick={() => setStdinOpen((o) => !o)}
            aria-expanded={stdinOpen}
          >
            stdin {stdin.length > 0 && `(${stdin.length})`}
            <IconChevronDown size={14} className="chevron" />
          </button>
          {stdinOpen && (
            <textarea
              className="stdin-area"
              value={stdin}
              onChange={(e) => onStdinChange(e.target.value)}
              placeholder="Text piped to your program's standard input"
              spellCheck={false}
            />
          )}
        </div>
      </div>
    </section>
  )
}
