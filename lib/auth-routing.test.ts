import { describe, expect, it } from 'vitest'
import { dashboardPathForRole, loginPathForRole, postLoginPath } from './auth-routing'

describe('role-specific auth routes', () => {
  it('maps developers and customers to their own dashboards and login pages', () => {
    expect(dashboardPathForRole('STUDENT')).toBe('/dashboard')
    expect(dashboardPathForRole('BRAND')).toBe('/brand')
    expect(loginPathForRole('STUDENT')).toBe('/login/developer')
    expect(loginPathForRole('BRAND')).toBe('/login/customer')
  })

  it('keeps post-login redirects within the account role workspace', () => {
    expect(postLoginPath('STUDENT', '/dashboard?tab=proof')).toBe('/dashboard?tab=proof')
    expect(postLoginPath('STUDENT', '/coins')).toBe('/coins')
    expect(postLoginPath('BRAND', '/subscription')).toBe('/subscription')
    expect(postLoginPath('BRAND', '/dashboard')).toBe('/brand')
    expect(postLoginPath('STUDENT', '//attacker.example')).toBe('/dashboard')
  })
})
