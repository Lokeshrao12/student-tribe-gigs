import { describe, expect, it } from 'vitest'
import { authorize } from './authz'

describe('authorize', () => {
  it('denies unauthenticated callers', () => {
    expect(authorize({ authenticated: false, role: null }, ['customer'])).toBe(false)
  })

  it('denies a role outside the allowed role set', () => {
    expect(authorize({ authenticated: true, role: 'developer' }, ['customer'])).toBe(false)
  })

  it('allows an authenticated caller with an allowed role', () => {
    expect(authorize({ authenticated: true, role: 'customer' }, ['customer', 'administrator'])).toBe(true)
  })
})
