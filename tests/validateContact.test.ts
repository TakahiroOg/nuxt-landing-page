import { describe, it, expect } from 'vitest'
import { validateContact } from '../composables/validateContact'

describe('validateContact', () => {
  it('accepts a valid form', () => {
    expect(validateContact({ name: 'Aki', email: 'aki@example.com', message: 'Please show me a demo.' })).toEqual({})
  })
  it('reports every invalid field', () => {
    const e = validateContact({ name: ' ', email: 'nope', message: 'hi' })
    expect(Object.keys(e).sort()).toEqual(['email', 'message', 'name'])
  })
  it('trims whitespace before checking', () => {
    expect(validateContact({ name: '  Jo  ', email: ' jo@x.io ', message: '   a valid long message  ' })).toEqual({})
  })
})
