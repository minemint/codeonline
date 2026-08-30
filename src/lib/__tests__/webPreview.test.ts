import { describe, expect, it } from 'vitest'
import { buildPreviewDoc, escapeClosingScriptTag } from '../webPreview'

const files = {
  html: '<!DOCTYPE html>\n<html>\n<head>\n<meta charset="utf-8">\n</head>\n<body>\n<h1>Hi</h1>\n</body>\n</html>',
  css: 'h1 { color: red; }',
  js: 'console.log("hi");',
}

describe('escapeClosingScriptTag', () => {
  it('neutralizes closing script tags inside user code', () => {
    expect(escapeClosingScriptTag('alert(1)</script>')).toBe('alert(1)<\\/script>')
    expect(escapeClosingScriptTag('a</SCRIPT>b')).toBe('a<\\/script>b')
    expect(escapeClosingScriptTag('no tags here')).toBe('no tags here')
  })
})

describe('buildPreviewDoc', () => {
  it('injects css into head and scripts at the end of body', () => {
    const doc = buildPreviewDoc(files)
    expect(doc).toContain('<style>')
    expect(doc.indexOf('h1 { color: red; }')).toBeGreaterThan(-1)
    expect(doc).toContain('console.log("hi");')

    const stylePos = doc.indexOf('<style>')
    const scriptPos = doc.indexOf('console.log')
    const bodyOpen = doc.indexOf('<body>')
    expect(stylePos).toBeGreaterThan(-1)
    expect(stylePos).toBeLessThan(bodyOpen)
    expect(scriptPos).toBeGreaterThan(bodyOpen)
  })

  it('escapes user js that closes its own script tag', () => {
    const doc = buildPreviewDoc({ ...files, js: 'console.log("</script>")' })
    expect(doc).toContain('console.log("<\\/script>")')
    // exactly one real closing tag for the user script block (plus bridge's own)
    expect(doc.match(/<\/script>/g)?.length).toBe(2)
  })

  it('wraps fragment html without head/body into a full document', () => {
    const doc = buildPreviewDoc({ html: '<p>fragment</p>', css: 'p{}', js: '' })
    expect(doc).toContain('<!DOCTYPE html>')
    expect(doc).toContain('<p>fragment</p>')
    expect(doc).toContain('<style>')
  })
})
