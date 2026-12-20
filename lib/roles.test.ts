import { describe, expect, it } from 'vitest'
import { selfAssignableRoleSchema } from './roles'

describe('self-assignable account roles', () => {
  it('accepts student and brand roles', () => {
    expect(selfAssignableRoleSchema.safeParse('STUDENT').success).toBe(true)
    expect(selfAssignableRoleSchema.safeParse('BRAND').success).toBe(true)
  })

  it('rejects admin and arbitrary client-provided roles', () => {
    expect(selfAssignableRoleSchema.safeParse('ADMIN').success).toBe(false)
    expect(selfAssignableRoleSchema.safeParse('SUPERUSER').success).toBe(false)
  })
})
