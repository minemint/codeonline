import { describe, expect, it } from 'vitest'
import { LANGUAGES, WEB_ID, getLanguage, isWebFiles, isWebMode, slotKey, type WebFiles } from '../languages'

describe('language registry', () => {
  it('has 21 entries: 20 executable languages plus the web mode', () => {
    expect(LANGUAGES).toHaveLength(21)
    expect(LANGUAGES.filter((l) => l.category === 'backend')).toHaveLength(20)
    expect(LANGUAGES.filter((l) => l.category === 'frontend')).toHaveLength(1)
  })

  it('has unique ids', () => {
    const ids = LANGUAGES.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('gives every executable language a compiler, template, monaco id and extension', () => {
    for (const lang of LANGUAGES) {
      if (lang.id === WEB_ID) continue
      expect(lang.compiler, `${lang.id} compiler`).toBeTruthy()
      expect(lang.ext, `${lang.id} ext`).toMatch(/^\w+$/)
      expect(lang.monaco, `${lang.id} monaco`).toBeTruthy()
      expect(typeof lang.template, `${lang.id} template`).toBe('string')
      expect((lang.template as string).trim().length, `${lang.id} template body`).toBeGreaterThan(10)
      expect(lang.color, `${lang.id} color`).toMatch(/^#/)
    }
  })

  it('web mode has html, css and js templates', () => {
    const web = getLanguage(WEB_ID)
    expect(isWebMode(web.id)).toBe(true)
    expect(isWebFiles(web.template)).toBe(true)
    const files = web.template as WebFiles
    expect(files.html).toContain('<h1>')
    expect(files.css).toContain('body')
    expect(files.js).toContain('addEventListener')
  })

  it('falls back to the first language for unknown ids', () => {
    expect(getLanguage('nope').id).toBe(LANGUAGES[0].id)
  })

  it('builds slot keys with and without a file part', () => {
    expect(slotKey('python')).toBe('python')
    expect(slotKey('web', 'css')).toBe('web.css')
  })
})
