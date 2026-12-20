'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, BriefcaseBusiness, CheckCircle2, Trash2 } from 'lucide-react'
import { z } from 'zod'
import { Badge, Button } from '@/components/primitives'
import { BackButton } from '@/components/back-button'

const gigCategories = ['Content creation', 'Design', 'Campus marketing', 'Photography', 'Surveys', 'Event support'] as const
const storageKey = 'st-gigs-employer-drafts-v1'

const demoGigSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(5).max(80),
  category: z.enum(gigCategories),
  description: z.string().min(20).max(1000),
  budget: z.number().int().min(1).max(500000),
  deadlineDays: z.number().int().min(1).max(30),
  proof: z.string().min(8).max(500),
  createdAt: z.string().datetime(),
})

const demoGigsSchema = z.array(demoGigSchema)
type DemoGig = z.infer<typeof demoGigSchema>

export default function SubscriptionPage() {
  const [gigs, setGigs] = useState<DemoGig[]>([])
  const [ready, setReady] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(storageKey)
        if (saved) {
          let savedData: unknown
          let isReadable = true
          try {
            savedData = JSON.parse(saved)
          } catch {
            isReadable = false
            setMessage('Saved draft data is invalid. You can create a fresh draft below.')
          }
          if (isReadable) {
            const parsed = demoGigsSchema.safeParse(savedData)
            if (parsed.success) setGigs(parsed.data)
            else setMessage('Saved drafts could not be read. You can create a fresh draft below.')
          }
        }
      } catch {
        setMessage('Browser storage is unavailable. Drafts will only stay visible until you leave this page.')
      }
      setReady(true)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  function createGig(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    const form = event.currentTarget
    const formData = new FormData(form)
    const result = demoGigSchema.safeParse({
      id: crypto.randomUUID(),
      title: String(formData.get('title') ?? '').trim(),
      category: String(formData.get('category') ?? ''),
      description: String(formData.get('description') ?? '').trim(),
      budget: Number(formData.get('budget')),
      deadlineDays: Number(formData.get('deadlineDays')),
      proof: String(formData.get('proof') ?? '').trim(),
      createdAt: new Date().toISOString(),
    })

    if (!result.success) {
      setMessage(result.error.issues[0]?.message ?? 'Check the gig details and try again.')
      return
    }

    const next = [result.data, ...gigs]
    setGigs(next)
    form.reset()
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
      setMessage('Gig draft created and saved in this browser. It has not been published.')
    } catch {
      setMessage('Gig draft created for this session, but browser storage is unavailable so it will not persist.')
    }
  }

  function removeGig(id: string) {
    const next = gigs.filter((gig) => gig.id !== id)
    setGigs(next)
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
      setMessage('Gig draft removed.')
    } catch {
      setMessage('Draft removed from this page, but browser storage could not be updated.')
    }
  }

  return (
    <main className="subscription-page gig-studio-page">
      <header className="gig-studio-header">
        <BackButton fallbackHref="/brand" label="Back to customer dashboard" />
        <span><BriefcaseBusiness size={18} /> st.ONE · Employer Studio</span>
      </header>

      <section className="gig-studio-hero">
        <Badge tone="lime">EMPLOYER WORKSPACE</Badge>
        <h1>Create a campus gig</h1>
        <p>Write a clear brief, set a fair budget, and explain exactly what the student should deliver.</p>
        <div className="gig-studio-notice"><CheckCircle2 size={18} /><span><strong>Prototype mode.</strong> Drafts are stored in this browser only. They are not published, applications are not collected, and no payment or escrow is created.</span></div>
      </section>

      <div className="gig-studio-layout">
        <section className="gig-creator-card" aria-labelledby="gig-form-title">
          <div className="gig-creator-heading"><div><p>NEW LISTING</p><h2 id="gig-form-title">Gig details</h2></div><Badge tone="info">Draft</Badge></div>
          <form className="gig-creator-form" onSubmit={createGig}>
            <label>Gig title<input name="title" type="text" minLength={5} maxLength={80} placeholder="Example: Create a 30-second campus reel" required /></label>
            <div className="gig-creator-fields">
              <label>Category<select name="category" defaultValue="Content creation">{gigCategories.map((category) => <option key={category}>{category}</option>)}</select></label>
              <label>Budget (₹)<input name="budget" type="number" min={1} max={500000} step={1} defaultValue={500} required /></label>
              <label>Deadline (days)<input name="deadlineDays" type="number" min={1} max={30} step={1} defaultValue={3} required /></label>
            </div>
            <label>What should the student do?<textarea name="description" minLength={20} maxLength={1000} placeholder="Describe the task, audience, and any instructions the student needs." required /></label>
            <label>What proof or deliverable is required?<textarea name="proof" minLength={8} maxLength={500} placeholder="Example: A preview link and the final vertical video file." required /></label>
            <Button type="submit" disabled={!ready} rightIcon={<ArrowRight size={17} />}>Create gig draft</Button>
          </form>
          {message ? <p className="gig-studio-message" role="status">{message}</p> : null}
        </section>

        <aside className="gig-drafts-card" aria-labelledby="gig-drafts-title">
          <div className="gig-creator-heading"><div><p>THIS BROWSER</p><h2 id="gig-drafts-title">Your gig drafts</h2></div><Badge>{gigs.length}</Badge></div>
          {!ready ? <p className="gig-drafts-empty">Loading saved drafts…</p> : gigs.length === 0 ? <div className="gig-drafts-empty"><BriefcaseBusiness size={24} /><strong>No gig drafts yet</strong><span>Complete the form to create your first local demo draft.</span></div> : <div className="gig-drafts-list">{gigs.map((gig) => <article className="gig-draft" key={gig.id}><div className="gig-draft-title"><div><Badge tone="warning">LOCAL DEMO DRAFT</Badge><h3>{gig.title}</h3></div><button type="button" aria-label={`Remove ${gig.title}`} onClick={() => removeGig(gig.id)}><Trash2 size={16} /></button></div><p>{gig.category} · ₹{gig.budget.toLocaleString('en-IN')} · {gig.deadlineDays} {gig.deadlineDays === 1 ? 'day' : 'days'}</p><p>{gig.description}</p><div className="gig-draft-proof"><strong>Required proof</strong><span>{gig.proof}</span></div><small>Created {new Date(gig.createdAt).toLocaleDateString()}</small></article>)}</div>}
        </aside>
      </div>
    </main>
  )
}
