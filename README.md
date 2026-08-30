# CodeOnline — Online Code Compiler

**Live demo:** https://minemint.github.io/codeonline/

A clean, minimal web app for writing and running code in **20 languages** right in your browser — plus a **Web mode** with a live HTML/CSS/JS preview. Built with Vite, React, TypeScript and the Monaco editor (the editor that powers VS Code).

![CodeOnline dark theme](final_dark_python.png)

## Languages

| | | | |
|---|---|---|---|
| Python | JavaScript (Node) | TypeScript | Java |
| C | C++ | C# | Go |
| Rust | PHP | Ruby | Julia |
| Lua | Bash | R | Perl |
| Haskell | Scala | SQL (SQLite) | Zig |

Executable languages run on the free [Wandbox](https://wandbox.org/) public API (no API key required). The **Web** mode (Frontend group in the picker) runs entirely in your browser in a sandboxed iframe with a live preview and console capture.

> Notes on the lineup: Swift and Elixir were dropped because their Wandbox runtimes are currently broken, and Kotlin/Dart are not offered by Wandbox at all. They are one-line additions in `src/lib/languages.ts` if a working runtime becomes available.

## Features

- **Monaco editor** with per-language syntax highlighting and custom dark/light themes
- **Run with `Ctrl`/`⌘` + `Enter`** — stdout, stderr and compiler errors are shown separately, with status chip and elapsed time
- **stdin support** — collapsible input box piped to your program
- **Web mode** — HTML/CSS/JS tabs, debounced live preview, captured `console.log`/`warn`/`error` and uncaught errors
- **Autosave** — code per language is kept in `localStorage`; reset to the starter template anytime
- **Language picker** with search, grouped by Frontend / Backend, colored per language
- Dark & light themes (follows your system preference, toggle persisted)
- Download the current file, copy output, fully responsive layout

## Getting started

Requires Node.js 18+.

```bash
npm install
npm run dev        # start dev server at http://localhost:5173
```

Production build:

```bash
npm run build      # type-check + bundle into dist/
npm run preview    # serve the production build locally
```

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Serve the built app |
| `npm test` | Run unit tests (Vitest) |
| `npm run verify:templates` | Run every starter template against the live Wandbox API and report pass/fail |

## Project structure

```
src/
├── App.tsx                  # state, run flow, layout wiring
├── components/
│   ├── Header.tsx           # brand, language picker, Run, theme toggle
│   ├── LanguagePicker.tsx   # searchable, grouped dropdown
│   ├── CodeEditor.tsx       # Monaco wrapper + custom themes + workers
│   ├── OutputPanel.tsx      # stdout/stderr/compiler output + stdin
│   ├── WebPreview.tsx       # live preview iframe + console pane
│   └── Icons.tsx
├── lib/
│   ├── languages.ts         # the language registry — add a language here
│   ├── wandbox.ts           # Wandbox API adapter (runCode, normalize)
│   ├── webPreview.ts        # composes the sandboxed preview document
│   └── storage.ts           # localStorage helpers (theme, code, language)
└── styles/global.css        # design tokens + all styling (no framework)
scripts/verify-templates.mjs # live checker for all starter templates
```

## How execution works

1. Code + optional stdin are POSTed to `https://wandbox.org/api/compile.json` with the compiler chosen in `src/lib/languages.ts`.
2. The response is normalized into `{ ok, stdout, stderr, compileOutput, signal }` and rendered in the output panel.
3. Wandbox sends `Access-Control-Allow-Origin: *`, so the static site calls it directly — no backend needed.
4. If CORS ever changes, point `VITE_WANDBOX_BASE` at a same-origin proxy; a `/wandbox-api` dev proxy is already wired in `vite.config.ts`.

Execution limits are Wandbox's (a few seconds of run time per request); the app shows a friendly error card with retry on network failures or timeouts.

## Deployment

The app is a static site — `npm run build` and host `dist/` on any static host (Netlify, Vercel, GitHub Pages, …). No server-side component is required.
