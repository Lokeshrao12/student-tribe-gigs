import { describe, expect, it } from 'vitest'
import { authErrorMessage, isAuthRateLimitError } from './auth-errors'

describe('auth error messages', () => {
  it('replaces raw email rate-limit responses with safe next steps', () => {
    const error = { code: 'over_email_send_rate_limit', message: 'Email rate limit exceeded' }
    expect(isAuthRateLimitError(error)).toBe(true)
    expect(authErrorMessage(error, 'signup')).toContain('Wait before requesting another')
    expect(authErrorMessage(error, 'signup')).not.toContain('rate limit exceeded')
  })

  it('gives password sign-in errors an actionable message', () => {
    expect(authErrorMessage({ message: 'Invalid login credentials' }, 'login'))
      .toContain('Email or password is incorrect')
  })
})
