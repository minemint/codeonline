/**
 * Live-checks every starter template against the Wandbox API.
 * Run with: npm run verify:templates
 */
import { LANGUAGES } from '../.cache/languages.mjs'

const API = 'https://wandbox.org/api/compile.json'
const CONCURRENCY = 3

async function runOne(lang) {
  const started = Date.now()
  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ compiler: lang.compiler, code: lang.template, stdin: '' }),
      signal: AbortSignal.timeout(90_000),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    const ok = data.status === '0'
    return {
      id: lang.id,
      ok,
      ms: Date.now() - started,
      out: (data.program_output || '').trim().split('\n').slice(0, 2).join(' | '),
      err: ok ? '' : (data.compiler_error || data.program_error || 'unknown failure').slice(0, 220),
    }
  } catch (err) {
    return { id: lang.id, ok: false, ms: Date.now() - started, out: '', err: err.message }
  }
}

const targets = LANGUAGES.filter((l) => l.category === 'backend')
const results = []
const queue = [...targets]

async function worker() {
  while (queue.length) {
    results.push(await runOne(queue.shift()))
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, worker))

results.sort((a, b) => targets.findIndex((t) => t.id === a.id) - targets.findIndex((t) => t.id === b.id))
for (const r of results) {
  const mark = r.ok ? 'PASS' : 'FAIL'
  console.log(`${mark}  ${r.id.padEnd(11)} ${String(r.ms).padStart(6)}ms  ${r.ok ? r.out : r.err}`)
}

const failed = results.filter((r) => !r.ok)
console.log(`\n${results.length - failed.length}/${results.length} templates passed`)
process.exit(failed.length ? 1 : 0)
