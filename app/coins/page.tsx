import Link from 'next/link'
import { ArrowRight, Coins, ShieldCheck } from 'lucide-react'
import { Avatar, Badge } from '@/components/primitives'
import { BackButton } from '@/components/back-button'

export default function CoinsPage() {
  return (
    <main className="student-dashboard">
      <aside className="student-sidebar">
        <Link className="student-brand" href="/"><span>ST</span><b>Gigs</b></Link>
        <nav aria-label="Developer navigation">
          <Link href="/dashboard">Overview</Link>
          <Link href="/gigs">Explore gigs</Link>
          <Link href="/dashboard#proof-passport">Proof Passport</Link>
          <Link className="active" href="/coins">St. Coins</Link>
        </nav>
        <div className="student-profile"><Avatar name="Developer account" status="online" /><span><strong>Developer account</strong><small>Developer workspace</small></span></div>
      </aside>
      <section className="student-main">
        <header className="student-topbar"><BackButton fallbackHref="/dashboard" label="Back to dashboard" /><strong>St. Coins</strong></header>
        <div className="student-content">
          <div className="student-welcome">
            <div>
              <Badge tone="lime">DEMO WALLET</Badge>
              <h1>St. Coins</h1>
              <p>Learn what the sample points mean in this prototype.</p>
            </div>
          </div>
          <section className="student-stats coins-overview" aria-label="St. Coins balance">
            <article className="coins-stat"><span><Coins size={18} /> Sample balance</span><strong>1,250</strong><small>Demo points only</small></article>
            <article><span>Cash value</span><strong>None</strong><small>Not redeemable or transferable</small></article>
            <article><span>Live transactions</span><strong>None</strong><small>No wallet ledger is connected</small></article>
            <article><span>Account sync</span><strong>Demo</strong><small>This balance is not stored per account</small></article>
          </section>
          <section className="student-info-grid coins-information" aria-label="St. Coins information">
            <article className="student-detail-card">
              <Badge tone="info">Prototype points</Badge>
              <h2>What are St. Coins?</h2>
              <p>The balance shown here is sample interface content. It does not represent money, earnings, a reward, or a claim against Student Tribe Gigs.</p>
            </article>
            <article className="student-detail-card">
              <Badge tone="warning">No real wallet</Badge>
              <h2>How can I use them?</h2>
              <p>Buying, earning, transferring, and redeeming coins are not enabled. Do not pay anyone to receive or unlock St. Coins.</p>
            </article>
            <article className="student-detail-card">
              <Badge tone="lime">Stay informed</Badge>
              <h2>Future updates</h2>
              <p>If a real rewards feature is introduced, its value, rules, and transaction history will be explained before it is enabled.</p>
              <Link href="/gigs">Explore sample gigs <ArrowRight size={15} /></Link>
            </article>
          </section>
          <p className="customer-dashboard-note"><ShieldCheck size={16} /> St. Coins have no cash value in this demo. No payment or wallet transaction occurs here.</p>
        </div>
      </section>
    </main>
  )
}
