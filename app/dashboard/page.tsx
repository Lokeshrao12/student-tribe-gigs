'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight, Bell, Coins, Flame, Search, Sparkles } from 'lucide-react'
import { Avatar, Badge } from '@/components/primitives'
import { BackButton } from '@/components/back-button'

const recommended = [
  { title: 'Create a 30-second food reel', brand: 'Campus Fuel', type: 'Content', budget: '₹500', deadline: '2 days', proof: true, firstGig: true },
  { title: 'Place posters in college library', brand: 'Northstar', type: 'Postering', budget: '₹350', deadline: '3 days', proof: true, firstGig: false },
  { title: 'Complete a campus product survey', brand: 'StudyMart', type: 'Survey', budget: '₹300', deadline: '1 day', proof: false, firstGig: false },
]

export default function StudentDashboard() {
  const [query, setQuery] = useState('')
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const filteredRecommended = useMemo(() => {
    const search = query.trim().toLowerCase()
    if (!search) return recommended
    return recommended.filter((gig) => `${gig.title} ${gig.brand} ${gig.type}`.toLowerCase().includes(search))
  }, [query])

  return (
    <main className="student-dashboard">
      <aside className="student-sidebar">
        <Link className="student-brand" href="/"><span>ST</span><b>Gigs</b></Link>
        <nav aria-label="Developer navigation"><Link className="active" href="/dashboard">Overview</Link><Link href="/gigs">Explore gigs</Link><Link href="/dashboard#proof-passport">Proof Passport</Link><Link href="/coins">St. Coins</Link></nav>
        <div className="student-profile"><Avatar name="Developer account" status="online" /><span><strong>Developer account</strong><small>Developer workspace</small></span></div>
      </aside>
      <section className="student-main">
        <header className="student-topbar developer-topbar"><BackButton fallbackHref="/gigs" label="Back" /><label><Search size={18} /><input aria-label="Search recommended gigs" placeholder="Search gigs, brands or skills" value={query} onChange={(event) => setQuery(event.target.value)} /></label><button type="button" aria-label="Notifications" aria-expanded={notificationsOpen} aria-controls="student-notifications" onClick={() => setNotificationsOpen((open) => !open)}><Bell size={19} /><i /></button></header>
        {notificationsOpen ? <div className="student-notice" id="student-notifications" role="status"><strong>No new notifications.</strong><span>Demo reminders and application updates will appear here.</span><Link href="/demo/first-500">Continue your first-gig demo <ArrowRight size={14} /></Link></div> : null}
        <div className="student-content">
          <div className="student-welcome"><div><Badge tone="lime">Developer workspace</Badge><h1>Your developer dashboard</h1><p>Explore campus gigs, build proof, and manage your applications.</p><Link className="first-500-dashboard-link" href="/demo/first-500">Walk through your first ₹500 gig <ArrowRight size={16} /></Link></div><span className="streak"><Flame size={18} /> 6 day streak</span></div>
          <section className="student-stats">
            <article><span>Total earned</span><strong>₹4,800</strong><small>DEMO / SANDBOX</small></article>
            <article><span>Active gigs</span><strong>3</strong><small>1 review due</small></article>
            <article><span>Rating</span><strong>4.9</strong><small>Across 8 gigs</small></article>
            <article className="coins-stat"><span><Coins size={18} /> St. Coins</span><strong>1,250</strong><small>Not redeemable for cash</small></article>
          </section>
          <div className="student-grid">
            <section className="student-card"><div className="student-card-header"><div><h2>Recommended gigs</h2><p>Matched to your skills and availability</p></div><Link href="/gigs">View all</Link></div>{filteredRecommended.length ? <div className="gig-grid">{filteredRecommended.map((gig) => <article className="gig-card" key={gig.title}><div className="gig-card-top"><Avatar name={gig.brand} initials={gig.brand.slice(0,2)} /><Badge tone={gig.proof ? 'lime' : 'neutral'}>{gig.proof ? 'Proof required' : gig.type}</Badge></div><h3>{gig.title}</h3><p>{gig.brand} · {gig.deadline}</p><div className="gig-card-footer"><strong>{gig.budget}</strong><Link href={gig.firstGig ? '/demo/first-500' : '/gigs'}>{gig.firstGig ? 'Open guided demo' : 'Browse sample gigs'} <Sparkles size={14} /></Link></div></article>)}</div> : <p className="empty-search" role="status">No recommended gigs match “{query}”. Try another title, brand, or skill.</p>}</section>
            <section className="student-card earnings-card"><div className="student-card-header"><div><h2>Earnings</h2><p>Last 6 months</p></div></div><div className="earnings-bars" aria-label="Monthly earnings chart">{[36,48,42,64,58,78].map((height, index) => <span key={index} style={{ height: `${height}%` }}><i /></span>)}</div></section>
          </div>
          <section className="student-info-grid" aria-label="Student account information">
            <article className="student-detail-card" id="proof-passport"><Badge tone="info">Profile</Badge><h2>Proof Passport</h2><p>Show verified skills and completed work samples to gig owners. Your starter proof is practice-only in this demo.</p><Link href="/demo/first-500">Create Starter Proof <ArrowRight size={15} /></Link></article>
            <article className="student-detail-card"><Badge tone="lime">Demo balance</Badge><h2>St. Coins</h2><p>1,250 sample points are shown for the prototype. They are not redeemable for cash or available outside this demo.</p><Link href="/coins">View St. Coins details <ArrowRight size={15} /></Link></article>
          </section>
        </div>
      </section>
    </main>
  )
}
