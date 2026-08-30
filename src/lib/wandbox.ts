/**
 * Adapter for the Wandbox public API — https://wandbox.org/
 *
 * Endpoint (verified live): POST /api/compile.json
 * The API sends `Access-Control-Allow-Origin: *`, so a static site can call
 * it directly from the browser. If that ever changes, point VITE_WANDBOX_BASE
 * at a same-origin proxy (see the /wandbox-api fallback in vite.config.ts).
 */
export interface RunResult {
  ok: boolean
  stdout: string
  stderr: string
  /** Compiler/interpreter diagnostics, set when the program never ran. */
  compileOutput: string
  signal: string
}

export interface WandboxRaw {
  status?: string
  signal?: string
  compiler_output?: string
  compiler_error?: string
  program_output?: string
  program_error?: string
}

const BASE: string = import.meta.env.VITE_WANDBOX_BASE ?? 'https://wandbox.org'
const EXECUTE_URL = `${BASE}/api/compile.json`
/** Compiled languages (Scala, Haskell, ...) can take a while to build. */
const TIMEOUT_MS = 90_000

export function normalize(raw: WandboxRaw): RunResult {
  return {
    ok: raw.status === '0',
    stdout: raw.program_output ?? '',
    stderr: raw.program_error ?? '',
    compileOutput: raw.compiler_error || raw.compiler_output || '',
    signal: raw.signal ?? '',
  }
}

export async function runCode(opts: {
  compiler: string
  code: string
  stdin?: string
}): Promise<RunResult> {
  let res: Response
  try {
    res = await fetch(EXECUTE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        compiler: opts.compiler,
        code: opts.code,
        stdin: opts.stdin ?? '',
        save: false,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
  } catch (err) {
    if (err instanceof DOMException && err.name === 'TimeoutError') {
      throw new Error('Execution timed out. Please try again.')
    }
    throw new Error('Could not reach the execution service. Check your connection and try again.')
  }

  if (!res.ok) {
    throw new Error(`Execution service returned HTTP ${res.status}. Please try again in a moment.`)
  }

  return normalize((await res.json()) as WandboxRaw)
}
