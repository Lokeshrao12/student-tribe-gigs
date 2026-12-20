import { describe, expect, it } from 'vitest'
import { completeStarterProof, initialDemoGigState, transitionDemoGig } from './demo-gig'

describe('first ₹500 demo gig state machine', () => {
  it('requires employer selection and funding before student work can start', () => {
    expect(() => transitionDemoGig(initialDemoGigState, 'APPLY', 'STUDENT')).toThrow(/Starter Proof/)
    const proof = completeStarterProof(initialDemoGigState, 'STUDENT')
    const applied = transitionDemoGig(proof, 'APPLY', 'STUDENT')
    const viewed = transitionDemoGig(applied, 'VIEW', 'BRAND')
    const shortlisted = transitionDemoGig(viewed, 'SHORTLIST', 'BRAND')
    const selected = transitionDemoGig(shortlisted, 'SELECT', 'BRAND')

    expect(() => transitionDemoGig(selected, 'START', 'STUDENT')).toThrow(/Forbidden/)

    const funded = transitionDemoGig(selected, 'FUND', 'BRAND')
    expect(funded.paymentStatus).toBe('FUNDED')
    expect(transitionDemoGig(funded, 'START', 'STUDENT').status).toBe('IN_PROGRESS')
  })

  it('creates a demo receipt only after an approved submission is released', () => {
    const proof = completeStarterProof(initialDemoGigState, 'STUDENT')
    const applied = transitionDemoGig(proof, 'APPLY', 'STUDENT')
    const viewed = transitionDemoGig(applied, 'VIEW', 'BRAND')
    const shortlisted = transitionDemoGig(viewed, 'SHORTLIST', 'BRAND')
    const selected = transitionDemoGig(shortlisted, 'SELECT', 'BRAND')
    const funded = transitionDemoGig(selected, 'FUND', 'BRAND')
    const started = transitionDemoGig(funded, 'START', 'STUDENT')
    const submitted = transitionDemoGig(started, 'SUBMIT', 'STUDENT', new Date('2026-01-01T00:00:00Z'))

    expect(submitted.paymentStatus).toBe('APPROVAL_WINDOW')
    expect(submitted.events.at(-1)?.dueAt).toBe('2026-01-04T00:00:00.000Z')
    expect(() => transitionDemoGig(submitted, 'RELEASE', 'SYSTEM')).toThrow(/Forbidden/)

    const approved = transitionDemoGig(submitted, 'APPROVE', 'BRAND')
    const paid = transitionDemoGig(approved, 'RELEASE', 'SYSTEM')
    expect(paid.status).toBe('PAID')
    expect(paid.paymentStatus).toBe('PAID')
    expect(paid.receiptId).toMatch(/^DEMO-500-/)
  })

  it('uses the selected listing budget in the selection event and demo receipt', () => {
    const proof = completeStarterProof(initialDemoGigState, 'STUDENT', new Date(), 'Completed the survey practice.')
    const applied = transitionDemoGig(proof, 'APPLY', 'STUDENT')
    const viewed = transitionDemoGig(applied, 'VIEW', 'BRAND')
    const shortlisted = transitionDemoGig(viewed, 'SHORTLIST', 'BRAND')
    const selected = transitionDemoGig(shortlisted, 'SELECT', 'BRAND', new Date(), 2000)
    expect(selected.events.at(-1)?.reason).toContain('₹2,000')

    const funded = transitionDemoGig(selected, 'FUND', 'BRAND')
    const started = transitionDemoGig(funded, 'START', 'STUDENT')
    const submitted = transitionDemoGig(started, 'SUBMIT', 'STUDENT')
    const approved = transitionDemoGig(submitted, 'APPROVE', 'BRAND')
    const paid = transitionDemoGig(approved, 'RELEASE', 'SYSTEM', new Date(), 2000)
    expect(paid.receiptId).toMatch(/^DEMO-2000-/)
  })
})
