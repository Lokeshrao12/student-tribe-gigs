'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Camera, Coins, FileText, MapPin, ShieldCheck, Sparkles, Video } from 'lucide-react'
import { Avatar, Badge } from '@/components/primitives'

const gigTypes = [
  { name: 'Content creation', icon: Video, earnings: '₹1,200 avg.', detail: 'Reels, hooks and scripts' },
  { name: 'Campus postering', icon: MapPin, earnings: '₹600 avg.', detail: 'Geo-tagged campus proof' },
  { name: 'Product surveys', icon: FileText, earnings: '₹500 avg.', detail: 'Structured responses' },
  { name: 'Social media', icon: Sparkles, earnings: '₹800 avg.', detail: 'Posts, stories and reach' },
  { name: 'Event photography', icon: Camera, earnings: '₹2,000 avg.', detail: 'RAW and edited media' },
]

export default function LandingPage() {
  return (
    <main className="landing">
      <nav className="landing-nav" aria-label="Public navigation">
        <Link className="landing-brand" href="/"><span className="landing-brand-mark">ST</span><span>Student Tribe <b>Gigs</b></span></Link>
        <div className="landing-links"><Link href="/gigs">Browse gigs</Link><Link href="/subscription">st. ONE</Link></div>
        <div className="landing-actions"><Link className="login-link" href="/login">Log in</Link><Link className="landing-primary" href="/signup">Join now <ArrowRight size={16} /></Link></div>
      </nav>

      <section className="hero">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32 }}>
          <Badge tone="lime">Built for 18+ college students</Badge>
          <h1>Earn your first<br /><em>₹1,000</em> from campus.</h1>
          <p>Discover verified brand gigs, build real proof, and get paid through safe escrow-backed work.</p>
          <div className="hero-actions"><Link className="landing-primary large" href="/gigs">Browse gigs <ArrowRight size={18} /></Link><Link className="landing-secondary" href="#how">How it works</Link></div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.32, delay: 0.08 }}>
          <div className="floating-gig">
            <div className="gig-brand"><Avatar name="Campus Fuel" initials="CF" /><span><strong>Campus Fuel</strong><small>Verified brand</small></span><Badge tone="lime">₹500</Badge></div>
            <h3>Create a 30-second campus reel</h3>
            <p>Content creation · 2 day deadline</p>
          </div>
          <div className="escrow-card">
            <span className="escrow-step active"><i>1</i>Funded</span><span className="escrow-line" /><span className="escrow-step"><i>2</i>In progress</span><span className="escrow-line" /><span className="escrow-step"><i>3</i>Released</span>
            <div className="escrow-proof"><ShieldCheck size={18} /><span><strong>Escrow secured</strong><small>DEMO / SANDBOX</small></span></div>
          </div>
        </motion.div>
      </section>

      <section className="trust-strip" aria-label="Trust controls">
        <span><ShieldCheck size={18} /> Escrow-backed payments</span><span><BadgeCheck size={18} /> Verified brands</span><span><Coins size={18} /> No scam listings</span>
      </section>

      <section className="gig-types" id="how">
        <div className="section-heading"><Badge tone="info">Find your fit</Badge><h2>One campus. Five ways to earn.</h2></div>
        <div className="gig-type-grid">
          {gigTypes.map(({ name, icon: Icon, earnings, detail }) => (
            <article key={name}><span className="gig-type-icon"><Icon size={22} /></span><h3>{name}</h3><p>{detail}</p><strong>{earnings}</strong></article>
          ))}
        </div>
      </section>

      <section className="landing-stats">
        <article><strong>12,000+</strong><span>students</span></article><article><strong>₹42L+</strong><span>paid out</span></article><article><strong>3,400+</strong><span>gigs completed</span></article>
      </section>
    </main>
  )
}
