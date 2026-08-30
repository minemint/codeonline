import Editor, { loader, type OnMount } from '@monaco-editor/react'
import * as monaco from 'monaco-editor'
import editorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker'
import cssWorker from 'monaco-editor/esm/vs/language/css/css.worker?worker'
import htmlWorker from 'monaco-editor/esm/vs/language/html/html.worker?worker'
import jsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker'
import tsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker'

// Use the locally bundled monaco instead of the default CDN build, so the
// editor also works offline / behind restricted networks.
self.MonacoEnvironment = {
  getWorker(_: string, label: string): Worker {
    switch (label) {
      case 'css':
      case 'scss':
      case 'less':
        return new cssWorker()
      case 'html':
      case 'handlebars':
      case 'razor':
        return new htmlWorker()
      case 'json':
        return new jsonWorker()
      case 'javascript':
      case 'typescript':
        return new tsWorker()
      default:
        return new editorWorker()
    }
  },
}

loader.config({ monaco })

export const EDITOR_THEME_DARK = 'codeonline-dark'
export const EDITOR_THEME_LIGHT = 'codeonline-light'

function defineThemes(monaco: typeof import('monaco-editor')): void {
  monaco.editor.defineTheme(EDITOR_THEME_DARK, {
    base: 'vs-dark',
    inherit: true,
    rules: [{ token: 'comment', foreground: '5c6370', fontStyle: 'italic' }],
    colors: {
      'editor.background': '#0b0d11',
      'editor.lineHighlightBackground': '#12151b',
      'editorLineNumber.foreground': '#3d434e',
      'editorLineNumber.activeForeground': '#8b919d',
      'editor.selectionBackground': '#31384266',
      'editorCursor.foreground': '#818cf8',
      'editorIndentGuide.background1': '#1a1e26',
      'scrollbarSlider.background': '#ffffff12',
      'scrollbarSlider.hoverBackground': '#ffffff1e',
    },
  })

  monaco.editor.defineTheme(EDITOR_THEME_LIGHT, {
    base: 'vs',
    inherit: true,
    rules: [{ token: 'comment', foreground: '9aa1ad', fontStyle: 'italic' }],
    colors: {
      'editor.background': '#fbfbfd',
      'editor.lineHighlightBackground': '#eef0f5',
      'editorLineNumber.foreground': '#c0c5ce',
      'editorLineNumber.activeForeground': '#5f6672',
      'editorCursor.foreground': '#6366f1',
      'editorIndentGuide.background1': '#e9ebf0',
      'scrollbarSlider.background': '#00000012',
      'scrollbarSlider.hoverBackground': '#0000001e',
    },
  })
}

interface CodeEditorProps {
  value: string
  language: string
  theme: 'dark' | 'light'
  onChange: (value: string) => void
}

export function CodeEditor({ value, language, theme, onChange }: CodeEditorProps) {
  const handleMount: OnMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      // Let the app-level handler own running; dispatch so it stays in sync.
      window.dispatchEvent(new CustomEvent('codeonline:run'))
    })
  }

  return (
    <div className="editor-wrap">
      <Editor
        value={value}
        language={language}
        theme={theme === 'dark' ? EDITOR_THEME_DARK : EDITOR_THEME_LIGHT}
        beforeMount={defineThemes}
        onMount={handleMount}
        onChange={(v) => onChange(v ?? '')}
        loading={<div className="empty-state"><span className="glyph">...</span></div>}
        options={{
          fontSize: 13.5,
          fontFamily: "'JetBrains Mono', ui-monospace, Consolas, monospace",
          fontLigatures: true,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          padding: { top: 14, bottom: 14 },
          renderLineHighlight: 'line',
          smoothScrolling: true,
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
          bracketPairColorization: { enabled: true },
          guides: { indentation: true },
          scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10 },
          overviewRulerBorder: false,
          overviewRulerLanes: 0,
        }}
      />
    </div>
  )
}
