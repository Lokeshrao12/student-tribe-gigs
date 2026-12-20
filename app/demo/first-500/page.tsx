'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft, ArrowRight, BadgeCheck, Check, Clock3, FileCheck2, Flag,
  HandCoins, LockKeyhole, RotateCcw, ShieldCheck, Sparkles, Star, Upload,
} from 'lucide-react'
import { Avatar, Badge, Button } from '@/components/primitives'
import {
  completeStarterProof,
  demoGigStateSchema,
  initialDemoGigState,
  transitionDemoGig,
  type DemoAction,
  type DemoActor,
  type DemoGigState,
} from '@/lib/demo-gig'
import { gigListings, type GigListing } from '@/lib/gig-listings'

const defaultGig = gigListings[0]
type Persona = 'STUDENT' | 'BRAND'

const steps = [
  ['DISCOVERED', 'Discover'],
  ['APPLIED', 'Apply'],
  ['SHORTLISTED', 'Selected'],
  ['CONTRACTED', 'Funded'],
  ['IN_PROGRESS', 'Deliver'],
  ['SUBMITTED', 'Review'],
  ['PAID', 'Paid'],
] as const

const labels: Record<DemoGigState['status'], string> = {
  DISCOVERED: 'Ready to apply',
  APPLIED: 'Applied',
  VIEWED: 'Viewed by brand',
  SHORTLISTED: 'Shortlisted',
  SELECTED: 'Selected',
  CONTRACTED: 'Contract confirmed · demo funds reserved',
  IN_PROGRESS: 'In progress',
  SUBMITTED: 'Submitted · approval window open',
  APPROVED: 'Approved · demo payout ready',
  PAID: 'Paid · sandbox demo',
}

const actions: Partial<Record<DemoGigState['status'], { student?: DemoAction; brand?: DemoAction }>> = {
  DISCOVERED: { student: 'APPLY' },
  APPLIED: { brand: 'VIEW' },
  VIEWED: { brand: 'SHORTLIST' },
  SHORTLISTED: { brand: 'SELECT' },
  SELECTED: { brand: 'FUND' },
  CONTRACTED: { student: 'START' },
  IN_PROGRESS: { student: 'SUBMIT' },
  SUBMITTED: { brand: 'APPROVE' },
}

const actionLabels: Record<DemoAction, string> = {
  APPLY: 'Send guided application',
  VIEW: 'Review application',
  SHORTLIST: 'Shortlist applicant',
  SELECT: 'Select student',
  FUND: 'Reserve demo funds',
  START: 'Start funded gig',
  SUBMIT: 'Submit deliverable',
  APPROVE: 'Approve deliverable',
  RELEASE: 'Simulate sandbox payout',
}

export default function First500DemoPage() {
  const [gig, setGig] = useState<GigListing>(defaultGig)
  const [state, setState] = useState<DemoGigState>(initialDemoGigState)
  const [persona, setPersona] = useState<Persona>('STUDENT')
  const [ready, setReady] = useState(false)
  const [proofOpen, setProofOpen] = useState(false)
  const [applicationOpen, setApplicationOpen] = useState(false)
  const [submissionOpen, setSubmissionOpen] = useState(false)
  const [error, setError] = useState('')
  const [storageNote, setStorageNote] = useState('')

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const requestedGigId = new URLSearchParams(window.location.search).get('gig')
        const requestedGig = gigListings.find((item) => item.id === requestedGigId)
        const activeGig = requestedGig ?? defaultGig
        setGig(activeGig)
        if (requestedGigId && !requestedGig) {
          setStorageNote('That gig was not found. Showing the first-gig demo instead.')
        }
        const saved = window.localStorage.getItem(getStorageKey(activeGig.id))
        if (saved) {
          const parsed = demoGigStateSchema.safeParse(JSON.parse(saved))
          if (parsed.success) setState(parsed.data)
          else setStorageNote('Saved demo progress is invalid. Reset the demo to continue safely.')
        }
      } catch {
        setStorageNote('Browser storage is unavailable. Progress will last only for this browser session.')
      }
      setReady(true)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const activeStep = useMemo(() => {
    if (state.status === 'VIEWED' || state.status === 'SHORTLISTED' || state.status === 'SELECTED') return 1
    const index = steps.findIndex(([status]) => status === state.status)
    return Math.max(index, 0)
  }, [state.status])

  function persist(next: DemoGigState) {
    setState(next)
    setError('')
    try {
      window.localStorage.setItem(getStorageKey(gig.id), JSON.stringify(next))
      setStorageNote('')
    } catch {
      setStorageNote('Browser storage is unavailable. Progress will last only for this browser session.')
    }
  }

  function doAction(action: DemoAction, actor: DemoActor) {
    try {
      persist(transitionDemoGig(state, action, actor, new Date(), gig.budgetAmount))
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'That action is not available in the current demo state.')
    }
  }

  function doProof() {
    try {
      persist(completeStarterProof(state, 'STUDENT', new Date(), gig.starterProof.reason))
      setProofOpen(false)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not complete the Starter Proof.')
    }
  }

  function reset() {
    persist(initialDemoGigState)
    setPersona('STUDENT')
    setProofOpen(false)
    setApplicationOpen(false)
    setSubmissionOpen(false)
  }

  const actorAction = actions[state.status]?.[persona.toLowerCase() as 'student' | 'brand']

  if (!ready) {
    return <main className="first500-page"><div className="demo-loading" role="status">Loading selected gig…</div></main>
  }

  return (
    <main className="first500-page">
      <header className="first500-topbar">
        <Link href="/gigs" className="first500-back"><ArrowLeft size={17} /> Explore gigs</Link>
        <div className="first500-brand"><span>ST</span> Student Tribe <b>Gigs</b></div>
        <Badge tone="warning">DEMO · NO MONEY MOVES</Badge>
      </header>

      <div className="first500-layout">
        <section className="first500-main">
          <div className="first500-title">
            <div>
              <Badge tone="lime">{gig.firstGig ? 'FIRST GIG TRACK' : 'GUIDED GIG TRACK'}</Badge>
              <h1>{gig.firstGig ? 'Your first ₹500, earned.' : gig.title}</h1>
              <p>A guided walkthrough of this gig, from task-specific practice proof to a simulated payout receipt.</p>
            </div>
            <button type="button" className="reset-demo" onClick={reset}><RotateCcw size={15} /> Reset demo</button>
          </div>

          <div className="first500-banner"><ShieldCheck size={19} /><span><strong>Honest demo mode.</strong> The employer, escrow, status changes, and receipt below are simulated. No real funds are held or transferred.</span></div>
          {storageNote ? <div className="first500-notice" role="status">{storageNote}</div> : null}
          {error ? <div className="first500-error" role="alert">{error}</div> : null}

          <section className="first500-card gig-brief">
            <div className="gig-brief-head">
              <div className="brand-lockup"><Avatar name={gig.brand} initials={gig.brand.slice(0, 2)} /><span><strong>{gig.brand}</strong><small><BadgeCheck size={13} /> Simulated employer account</small></span></div>
              <Badge tone={state.paymentStatus === 'NOT_FUNDED' ? 'neutral' : 'success'}>{state.paymentStatus === 'NOT_FUNDED' ? 'Funding pending' : 'Demo funds reserved'}</Badge>
            </div>
            <h2>{gig.title}</h2>
            <p className="brief-copy">{gig.description}</p>
            <div className="brief-facts">
              <div><HandCoins size={18} /><span><small>Demo budget</small><strong>₹{gig.budgetAmount.toLocaleString('en-IN')}</strong></span></div>
              <div><Clock3 size={18} /><span><small>Effort & deadline</small><strong>{gig.hours} {gig.hours === 1 ? 'hour' : 'hours'} · {gig.deadline}</strong></span></div>
              <div><Sparkles size={18} /><span><small>Experience</small><strong>{gig.beginnerFriendly ? 'Beginner friendly' : 'Guided demo'}</strong></span></div>
            </div>
            <div className="acceptance-box"><strong><FileCheck2 size={17} /> What “done” means</strong><ul>{gig.acceptanceCriteria.map((criterion) => <li key={criterion}>{criterion}</li>)}</ul></div>
            <div className="gig-safety-row"><span><LockKeyhole size={15} /> No application fee</span><span><ShieldCheck size={15} /> Protected-pay flow shown as demo</span><span><Flag size={15} /> Report suspicious requests</span></div>
          </section>

          <section className="first500-card journey-card">
            <div className="journey-heading"><div><h2>Your progress</h2><p>Every update shows who acts next and when.</p></div><Badge tone={state.status === 'PAID' ? 'success' : 'info'}>{labels[state.status]}</Badge></div>
            <div className="journey-steps" aria-label="Gig progress">
              {steps.map(([status, title], index) => {
                const done = steps.findIndex(([stepStatus]) => stepStatus === state.status) >= index || state.status === 'VIEWED' || state.status === 'SHORTLISTED' || state.status === 'SELECTED'
                return <div className={`journey-step ${done ? 'done' : ''} ${index === activeStep ? 'current' : ''}`} key={status}><span>{done ? <Check size={14} /> : index + 1}</span><small>{title}</small></div>
              })}
            </div>
            <div className="next-action"><div><small>NEXT ACTION OWNER</small><strong>{nextOwner(state, gig.brand)}</strong><span>{nextDue(state)}</span></div>
              {state.status === 'DISCOVERED' && !state.proofCompleted ? <Button onClick={() => setProofOpen(true)} leftIcon={<Sparkles size={17} />}>Complete Starter Proof</Button> : null}
              {state.status === 'DISCOVERED' && state.proofCompleted && persona === 'STUDENT' ? <Button onClick={() => setApplicationOpen(true)} rightIcon={<ArrowRight size={17} />}>Apply in 2 minutes</Button> : null}
              {actorAction && !(state.status === 'DISCOVERED' && persona === 'STUDENT') ? <Button onClick={() => state.status === 'IN_PROGRESS' ? setSubmissionOpen(true) : doAction(actorAction, persona)} leftIcon={state.status === 'SELECTED' ? <LockKeyhole size={17} /> : undefined}>{actorAction === 'SELECT' ? `Select student · ₹${gig.budgetAmount.toLocaleString('en-IN')} fixed` : actionLabels[actorAction]}</Button> : null}
              {state.status === 'APPROVED' ? <Button onClick={() => doAction('RELEASE', 'SYSTEM')} leftIcon={<HandCoins size={17} />}>{actionLabels.RELEASE}</Button> : null}
              {state.status === 'PAID' ? <a className="receipt-button" href="#receipt">View demo receipt <ArrowRight size={15} /></a> : null}
            </div>
          </section>

          <section className="first500-card event-card">
            <div className="journey-heading"><div><h2>Activity timeline</h2><p>Recorded demo events with actor, reason, and timestamp.</p></div></div>
            {state.events.length === 0 ? <div className="empty-events"><Sparkles size={20} /><span><strong>Your first step is yours.</strong><small>Complete the quick skill check to earn Starter Proof, then apply.</small></span></div> : <ol className="event-list">{state.events.slice().reverse().map((event) => <li key={event.id}><span className="event-dot" /><div><strong>{event.reason}</strong><small>{event.actor} · {new Date(event.timestamp).toLocaleString()}</small>{event.dueAt ? <Badge tone="warning">Review by {new Date(event.dueAt).toLocaleString()}</Badge> : null}</div></li>)}</ol>}
          </section>
        </section>

        <aside className="first500-side">
          <section className="first500-card persona-card">
            <p className="side-eyebrow">WALK THROUGH THE JOURNEY</p><h2>Switch perspective</h2><p>Try the same application as a student, then review it as the employer.</p>
            <div className="persona-toggle" role="tablist" aria-label="Demo perspective">
              <button type="button" role="tab" aria-selected={persona === 'STUDENT'} className={persona === 'STUDENT' ? 'active' : ''} onClick={() => setPersona('STUDENT')}>Student</button>
              <button type="button" role="tab" aria-selected={persona === 'BRAND'} className={persona === 'BRAND' ? 'active' : ''} onClick={() => setPersona('BRAND')}>Employer</button>
            </div>
            <div className="persona-status"><span className={`avatar ${persona === 'STUDENT' ? 'indigo' : 'amber'}`}>{persona === 'STUDENT' ? 'PN' : gig.brand.slice(0, 2).toUpperCase()}</span><span><strong>{persona === 'STUDENT' ? 'Priya Nair' : gig.brand}</strong><small>{persona === 'STUDENT' ? 'First-year · no resume needed' : 'Simulated employer demo account'}</small></span></div>
          </section>

          {persona === 'STUDENT' ? <section className="first500-card proof-card">
            <div className="side-card-heading"><span className="proof-star"><Star size={16} fill="currentColor" /></span><Badge tone={state.proofCompleted ? 'success' : 'warning'}>{state.proofCompleted ? 'Completed' : '10 min'}</Badge></div>
            <h2>Starter Proof</h2><p>Complete a short practice exercise related to this gig. It is not unpaid production work for the employer.</p>
            <div className="proof-skills">{gig.starterProof.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            {!state.proofCompleted && state.status === 'DISCOVERED' ? <Button variant="outline" onClick={() => setProofOpen(true)}>Start skill check</Button> : <div className="proof-complete"><Check size={15} /> Proof attached to your application</div>}
          </section> : <section className="first500-card scorecard-card">
            <div className="side-card-heading"><span className="proof-star"><FileCheck2 size={16} /></span><Badge tone="info">Blind first pass</Badge></div>
            <h2>Applicant scorecard</h2><p>Evaluate proof and the brief before personal details.</p>
            <div className="score-row"><span>Starter Proof</span><strong>Passed · {gig.starterProof.title}</strong></div><div className="score-row"><span>Brief understanding</span><strong>4 / 5</strong></div><div className="score-row"><span>Availability</span><strong>8 hrs / week</strong></div><div className="score-row"><span>Reliability</span><strong>New student</strong></div>
            <div className="blind-note"><LockKeyhole size={15} /> Name and college stay hidden for this first review.</div>
          </section>}

          <section className="first500-card payment-card">
            <div className="side-card-heading"><HandCoins size={20} /><Badge tone="warning">DEMO / SANDBOX</Badge></div>
            <h2>Payment tracker</h2>
            <div className="payment-amount">₹{gig.budgetAmount.toLocaleString('en-IN')} <small>student receives · demo only</small></div>
            <div className="payment-track"><span className={state.paymentStatus !== 'NOT_FUNDED' ? 'complete' : ''}>Funded</span><i /><span className={['WORK_SUBMITTED','APPROVAL_WINDOW','PAID'].includes(state.paymentStatus) ? 'complete' : ''}>Review</span><i /><span className={state.paymentStatus === 'PAID' ? 'complete' : ''}>Released</span></div>
            <p className="payment-disclaimer">Demo only. No actual payment, escrow, or payout occurs. Production payments require a regulated provider and KYC.</p>
            {state.receiptId ? <div id="receipt" className="receipt"><span>DEMO RECEIPT</span><strong>₹{gig.budgetAmount.toLocaleString('en-IN')} · PAID</strong><code>{state.receiptId}</code><small>No funds moved</small></div> : null}
          </section>

          <section className="first500-card report-card"><Flag size={17} /><span><strong>Something feels wrong?</strong><small>Report a suspicious request. Never pay to apply or move payment off-platform.</small></span><button type="button" onClick={() => setError('Demo report recorded locally. In production, reports are sent to the moderation queue.')}>Report</button></section>
        </aside>
      </div>

      {proofOpen ? <Modal title={`Starter Proof · ${gig.starterProof.title}`} onClose={() => setProofOpen(false)}>
        <p>{gig.starterProof.prompt}</p>
        <textarea aria-label={`Starter Proof · ${gig.starterProof.title}`} defaultValue={gig.starterProof.defaultValue} />
        <p className="proof-note">Practice assessment only. This is not unpaid production work for the employer.</p>
        <div className="modal-actions"><Button variant="outline" onClick={() => setProofOpen(false)}>Not now</Button><Button onClick={doProof} leftIcon={<Check size={16} />}>Submit practice proof</Button></div>
      </Modal> : null}

      {applicationOpen ? <Modal title="Apply to this gig" onClose={() => setApplicationOpen(false)}>
        <p>Your profile and task-specific Starter Proof will be shared with the simulated employer account.</p>
        <label className="demo-question">Why does this gig interest you?<textarea defaultValue={gig.applicationInterest} /></label>
        <label className="demo-question">How will you deliver the work?<textarea defaultValue={gig.applicationPlan} /></label>
        <div className="application-preview"><Badge tone="lime">Attached proof</Badge><span>Starter Proof · {gig.starterProof.title}</span><strong>Fixed demo budget: ₹{gig.budgetAmount.toLocaleString('en-IN')}</strong></div>
        <div className="modal-actions"><Button variant="outline" onClick={() => setApplicationOpen(false)}>Back</Button><Button onClick={() => { doAction('APPLY', 'STUDENT'); setApplicationOpen(false) }}>Preview & send application <ArrowRight size={16} /></Button></div>
      </Modal> : null}

      {submissionOpen ? <Modal title="Submit your deliverable" onClose={() => setSubmissionOpen(false)}>
        <p>Attach the requested deliverable and a short note. The demo approval window starts when you submit.</p>
        <label className="demo-question">Preview link<input type="url" placeholder="https://your-preview-link.example" /></label>
        <label className="demo-question">Submission note<textarea defaultValue={gig.submissionNote} /></label>
        <div className="upload-demo"><Upload size={19} /><span><strong>File upload is not connected in demo mode.</strong><small>Use a preview link above; private signed uploads will be added with storage setup.</small></span></div>
        <div className="modal-actions"><Button variant="outline" onClick={() => setSubmissionOpen(false)}>Cancel</Button><Button onClick={() => { doAction('SUBMIT', 'STUDENT'); setSubmissionOpen(false) }}>Submit for review <ArrowRight size={16} /></Button></div>
      </Modal> : null}
    </main>
  )
}

function getStorageKey(gigId: string): string {
  return gigId === defaultGig.id ? 'st-gigs-first-500-demo-v1' : `st-gigs-guided-demo-v1-${gigId}`
}

function nextOwner(state: DemoGigState, brand: string): string {
  if (state.status === 'DISCOVERED') return 'You · student'
  if (state.status === 'APPLIED' || state.status === 'VIEWED' || state.status === 'SHORTLISTED' || state.status === 'SELECTED' || state.status === 'SUBMITTED') return `${brand} · employer`
  if (state.status === 'CONTRACTED' || state.status === 'IN_PROGRESS') return 'You · student'
  if (state.status === 'APPROVED') return 'System · demo payout'
  return 'Complete · receipt ready'
}

function nextDue(state: DemoGigState): string {
  if (state.status === 'SUBMITTED') return 'Review window: up to 72 hours after submission.'
  if (state.status === 'PAID') return 'Sandbox receipt created · no real funds moved.'
  if (state.status === 'DISCOVERED') return 'No application fee · beginner-friendly.'
  if (state.status === 'APPROVED') return 'Simulate the demo release when ready.'
  return 'Next step and owner are shown as this demo progresses.'
}

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  const dialogRef = useRef<HTMLElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const dialog = dialogRef.current
    const focusable = dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href]')
    focusable?.[0]?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return <div className="first500-modal-backdrop" role="presentation" onMouseDown={onClose}><section ref={dialogRef} tabIndex={-1} className="first500-modal" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(event) => event.stopPropagation()}><header><h2>{title}</h2><button type="button" aria-label="Close dialog" onClick={onClose}>×</button></header>{children}</section></div>
}
