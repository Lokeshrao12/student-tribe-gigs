import Link from 'next/link'
import { ArrowRight, BriefcaseBusiness } from 'lucide-react'
import { Avatar, Badge } from '@/components/primitives'
import { BackButton } from '@/components/back-button'

export default function CustomerDashboard() {
  return (
    <main className="student-dashboard">
      <aside className="student-sidebar">
        <Link className="student-brand" href="/"><span>ST</span><b>Customer</b></Link>
        <nav aria-label="Customer navigation">
          <Link className="active" href="/brand">Overview</Link>
          <Link href="/subscription">Create or manage gigs</Link>
          <Link href="/gigs">Browse marketplace</Link>
        </nav>
        <div className="student-profile"><Avatar name="Customer account" status="online" /><span><strong>Customer account</strong><small>Brand workspace</small></span></div>
      </aside>
      <section className="student-main">
        <header className="student-topbar customer-topbar"><BackButton fallbackHref="/" label="Back" /><strong>Customer workspace</strong></header>
        <div className="student-content">
          <div className="student-welcome">
            <div>
              <Badge tone="info">Customer · Brand</Badge>
              <h1>Customer dashboard</h1>
              <p>Create campus opportunities and keep track of your gig drafts.</p>
            </div>
          </div>
          <section className="student-info-grid" aria-label="Customer actions">
            <article className="student-detail-card">
              <Badge tone="lime">st.ONE employer studio</Badge>
              <h2>Create a campus gig</h2>
              <p>Write a clear task brief, set a budget, and explain what the developer should deliver.</p>
              <Link href="/subscription">Open gig studio <ArrowRight size={15} /></Link>
            </article>
            <article className="student-detail-card">
              <Badge tone="info">Drafts</Badge>
              <h2>Manage your gig drafts</h2>
              <p>Review saved draft details or remove drafts from this browser. Drafts are not published.</p>
              <Link href="/subscription">View draft gigs <ArrowRight size={15} /></Link>
            </article>
            <article className="student-detail-card">
              <Badge>Marketplace</Badge>
              <h2>Explore student gigs</h2>
              <p>Browse the current sample listings and see how a student views a gig brief.</p>
              <Link href="/gigs">Browse sample gigs <ArrowRight size={15} /></Link>
            </article>
          </section>
          <p className="customer-dashboard-note"><BriefcaseBusiness size={16} /> Drafts stay in this browser in prototype mode; no listings or payments are published.</p>
        </div>
      </section>
    </main>
  )
}
