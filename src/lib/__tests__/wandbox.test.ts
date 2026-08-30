import { describe, expect, it } from 'vitest'
import { normalize } from '../wandbox'

describe('normalize', () => {
  it('maps a successful run', () => {
    const res = normalize({
      status: '0',
      program_output: '42\n',
      program_error: '',
      compiler_output: '',
      compiler_error: '',
      signal: '',
    })
    expect(res.ok).toBe(true)
    expect(res.stdout).toBe('42\n')
    expect(res.stderr).toBe('')
    expect(res.compileOutput).toBe('')
  })

  it('maps a runtime failure', () => {
    const res = normalize({ status: '1', program_error: 'ZeroDivisionError' })
    expect(res.ok).toBe(false)
    expect(res.stderr).toBe('ZeroDivisionError')
  })

  it('maps a compile failure separately from program stderr', () => {
    const res = normalize({ status: '1', compiler_error: 'expected ;' })
    expect(res.ok).toBe(false)
    expect(res.compileOutput).toBe('expected ;')
    expect(res.stderr).toBe('')
  })

  it('keeps the signal for killed processes', () => {
    const res = normalize({ status: '1', signal: 'SIGKILL' })
    expect(res.signal).toBe('SIGKILL')
  })

  it('tolerates a missing payload', () => {
    const res = normalize({})
    expect(res.ok).toBe(false)
    expect(res.stdout).toBe('')
  })
})
