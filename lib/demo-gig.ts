import { z } from 'zod'

export type DemoGigStatus =
  | 'DISCOVERED'
  | 'APPLIED'
  | 'VIEWED'
  | 'SHORTLISTED'
  | 'SELECTED'
  | 'CONTRACTED'
  | 'IN_PROGRESS'
  | 'SUBMITTED'
  | 'APPROVED'
  | 'PAID'

export type DemoPaymentStatus =
  | 'NOT_FUNDED'
  | 'FUNDED'
  | 'WORK_SUBMITTED'
  | 'APPROVAL_WINDOW'
  | 'PAID'

export type DemoActor = 'STUDENT' | 'BRAND' | 'SYSTEM'
export type DemoAction = 'APPLY' | 'VIEW' | 'SHORTLIST' | 'SELECT' | 'FUND' | 'START' | 'SUBMIT' | 'APPROVE' | 'RELEASE'

export type DemoGigEvent = {
  id: string
  actor: DemoActor
  from: DemoGigStatus
  to: DemoGigStatus
  reason: string
  timestamp: string
  nextOwner: DemoActor | null
  dueAt: string | null
}

export type DemoGigState = {
  status: DemoGigStatus
  paymentStatus: DemoPaymentStatus
  proofCompleted: boolean
  events: DemoGigEvent[]
  receiptId: string | null
}

const demoGigEventSchema = z.object({
  id: z.string(),
  actor: z.enum(['STUDENT', 'BRAND', 'SYSTEM']),
  from: z.enum(['DISCOVERED', 'APPLIED', 'VIEWED', 'SHORTLISTED', 'SELECTED', 'CONTRACTED', 'IN_PROGRESS', 'SUBMITTED', 'APPROVED', 'PAID']),
  to: z.enum(['DISCOVERED', 'APPLIED', 'VIEWED', 'SHORTLISTED', 'SELECTED', 'CONTRACTED', 'IN_PROGRESS', 'SUBMITTED', 'APPROVED', 'PAID']),
  reason: z.string(),
  timestamp: z.string().datetime(),
  nextOwner: z.enum(['STUDENT', 'BRAND', 'SYSTEM']).nullable(),
  dueAt: z.string().datetime().nullable(),
})

export const demoGigStateSchema = z.object({
  status: z.enum(['DISCOVERED', 'APPLIED', 'VIEWED', 'SHORTLISTED', 'SELECTED', 'CONTRACTED', 'IN_PROGRESS', 'SUBMITTED', 'APPROVED', 'PAID']),
  paymentStatus: z.enum(['NOT_FUNDED', 'FUNDED', 'WORK_SUBMITTED', 'APPROVAL_WINDOW', 'PAID']),
  proofCompleted: z.boolean(),
  events: z.array(demoGigEventSchema),
  receiptId: z.string().nullable(),
})

export const initialDemoGigState: DemoGigState = {
  status: 'DISCOVERED',
  paymentStatus: 'NOT_FUNDED',
  proofCompleted: false,
  events: [],
  receiptId: null,
}

export function completeStarterProof(
  state: DemoGigState,
  actor: DemoActor,
  now: Date = new Date(),
  reason = 'Completed the Starter Proof caption-writing skill check.',
): DemoGigState {
  if (state.status !== 'DISCOVERED' || actor !== 'STUDENT') {
    throw new Error(`Forbidden starter proof completion from ${state.status} by ${actor}`)
  }
  if (state.proofCompleted) return state
  return {
    ...state,
    proofCompleted: true,
    events: [...state.events, {
      id: `${now.getTime()}-${state.events.length}`,
      actor,
      from: state.status,
      to: state.status,
      reason,
      timestamp: now.toISOString(),
      nextOwner: 'STUDENT',
      dueAt: null,
    }],
  }
}

const transitions: Record<DemoAction, { from: DemoGigStatus; to: DemoGigStatus; actor: DemoActor; reason: string; nextOwner: DemoActor | null; payment?: DemoPaymentStatus }> = {
  APPLY: { from: 'DISCOVERED', to: 'APPLIED', actor: 'STUDENT', reason: 'Student submitted a guided application with Starter Proof.', nextOwner: 'BRAND', payment: 'NOT_FUNDED' },
  VIEW: { from: 'APPLIED', to: 'VIEWED', actor: 'BRAND', reason: 'Brand reviewed the application.', nextOwner: 'BRAND', payment: 'NOT_FUNDED' },
  SHORTLIST: { from: 'VIEWED', to: 'SHORTLISTED', actor: 'BRAND', reason: 'Brand shortlisted the proof-backed application.', nextOwner: 'BRAND', payment: 'NOT_FUNDED' },
  SELECT: { from: 'SHORTLISTED', to: 'SELECTED', actor: 'BRAND', reason: 'Brand selected the student and confirmed the fixed ₹500 scope.', nextOwner: 'BRAND', payment: 'NOT_FUNDED' },
  FUND: { from: 'SELECTED', to: 'CONTRACTED', actor: 'BRAND', reason: 'Demo funds reserved before work starts; no money moved.', nextOwner: 'STUDENT', payment: 'FUNDED' },
  START: { from: 'CONTRACTED', to: 'IN_PROGRESS', actor: 'STUDENT', reason: 'Student started the agreed gig after demo funding.', nextOwner: 'STUDENT', payment: 'FUNDED' },
  SUBMIT: { from: 'IN_PROGRESS', to: 'SUBMITTED', actor: 'STUDENT', reason: 'Student submitted the deliverable for review.', nextOwner: 'BRAND', payment: 'APPROVAL_WINDOW' },
  APPROVE: { from: 'SUBMITTED', to: 'APPROVED', actor: 'BRAND', reason: 'Brand approved the deliverable against the acceptance rubric.', nextOwner: 'SYSTEM', payment: 'APPROVAL_WINDOW' },
  RELEASE: { from: 'APPROVED', to: 'PAID', actor: 'SYSTEM', reason: 'Demo payout released after approval; no real funds moved.', nextOwner: null, payment: 'PAID' },
}

export function transitionDemoGig(
  state: DemoGigState,
  action: DemoAction,
  actor: DemoActor,
  now: Date = new Date(),
  gigBudget = 500,
): DemoGigState {
  const transition = transitions[action]
  if (action === 'APPLY' && !state.proofCompleted) {
    throw new Error('Complete Starter Proof before applying')
  }
  if (state.status !== transition.from || actor !== transition.actor) {
    throw new Error(`Forbidden demo gig transition: ${action} from ${state.status} by ${actor}`)
  }

  const dueAt = action === 'SUBMIT'
    ? new Date(now.getTime() + 72 * 60 * 60 * 1000).toISOString()
    : null
  const event: DemoGigEvent = {
    id: `${now.getTime()}-${state.events.length}`,
    actor,
    from: transition.from,
    to: transition.to,
    reason: action === 'SELECT'
      ? `Brand selected the student and confirmed the fixed ₹${gigBudget.toLocaleString('en-IN')} scope.`
      : transition.reason,
    timestamp: now.toISOString(),
    nextOwner: transition.nextOwner,
    dueAt,
  }

  return {
    status: transition.to,
    paymentStatus: transition.payment ?? state.paymentStatus,
    proofCompleted: state.proofCompleted,
    events: [...state.events, event],
    receiptId: action === 'RELEASE' ? `DEMO-${gigBudget}-${now.getTime()}` : state.receiptId,
  }
}
