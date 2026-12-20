'use client'

import { useState } from 'react'
import { Moon, Search, Sparkles } from 'lucide-react'
import { Avatar, Badge, Button, CurrencyInput, Dialog, Input, Select, Sheet, Tabs, Tooltip } from '@/components/primitives'

export default function DesignShowcase() {
  const [dark, setDark] = useState(false)
  const [tab, setTab] = useState('Overview')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [buttonMessage, setButtonMessage] = useState('')
  const [loadingDemo, setLoadingDemo] = useState(false)

  function showButtonInfo(label: string) {
    setButtonMessage(`${label} button selected. This design preview does not change gig or account data.`)
  }

  return (
    <main data-theme={dark ? 'dark' : 'light'} style={{ minHeight: '100vh', background: 'var(--bg-canvas)', color: 'var(--text-primary)', padding: '48px', fontFamily: 'var(--font-ui)' }}>
      <header style={{ maxWidth: 1280, margin: '0 auto 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div><Badge tone="lime">Student Tribe Gigs</Badge><h1 style={{ margin: '12px 0 0', fontFamily: 'var(--font-display)', fontSize: 'var(--text-5xl)', lineHeight: 1.1 }}>Design system</h1></div>
        <Button variant="outline" onClick={() => setDark((value) => !value)} leftIcon={<Moon size={18} />}>{dark ? 'Light mode' : 'Dark mode'}</Button>
      </header>

      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 24 }}>
        <section className="card" style={{ padding: 24 }}>
          <h2>Buttons</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Button leftIcon={<Sparkles size={16} />} onClick={() => showButtonInfo('Primary')}>Primary</Button><Button variant="secondary" onClick={() => showButtonInfo('Secondary')}>Secondary</Button><Button variant="outline" onClick={() => showButtonInfo('Outline')}>Outline</Button><Button variant="ghost" onClick={() => showButtonInfo('Ghost')}>Ghost</Button><Button variant="success" onClick={() => showButtonInfo('Approve')}>Approve</Button><Button variant="destructive" onClick={() => showButtonInfo('Reject')}>Reject</Button><Button loading={loadingDemo} onClick={() => { setLoadingDemo(true); window.setTimeout(() => { setLoadingDemo(false); showButtonInfo('Loading demo') }, 800) }}>{loadingDemo ? 'Loading…' : 'Simulate loading'}</Button>
          </div>
          {buttonMessage ? <p className="showcase-feedback" role="status">{buttonMessage}</p> : null}
        </section>
        <section className="card" style={{ padding: 24 }}>
          <h2>Inputs</h2>
          <div style={{ display: 'grid', gap: 16 }}>
            <Input label="Gig title" name="title" placeholder="Create a campus reel" prefixIcon={<Search size={16} />} helper="Keep it specific." />
            <Input label="Email" name="email" type="email" success="Looks good" defaultValue="priya@college.edu" />
            <CurrencyInput label="Gig budget" name="budget" defaultValue="500" helper="Budget is stored in paise." />
          </div>
        </section>
        <section className="card" style={{ padding: 24 }}>
          <h2>Select & tabs</h2>
          <Select label="Gig type" name="type" defaultValue="content"><option value="content">Content creation</option><option value="poster">Campus postering</option></Select>
          <div style={{ marginTop: 16 }}><Tabs items={['Overview','Deliverables','Reviews']} active={tab} onChange={setTab} /></div>
          <p className="showcase-feedback" role="status">{tab === 'Overview' ? 'Overview: gig summary and current status.' : tab === 'Deliverables' ? 'Deliverables: files and proof requested for this gig.' : 'Reviews: feedback and ratings after work is approved.'}</p>
        </section>
        <section className="card" style={{ padding: 24 }}>
          <h2>Badges & avatars</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <Badge>Open</Badge><Badge tone="success">Verified</Badge><Badge tone="warning">Under review</Badge><Badge tone="error">Disputed</Badge><Badge tone="lime">+250 Coins</Badge>
            <Avatar name="Priya Nair" size="lg" status="online" /><Avatar name="Campus Fuel" size="md" status="busy" />
            <Tooltip label="Escrow is funded"><Badge tone="info">Escrow funded</Badge></Tooltip>
          </div>
        </section>
        <section className="card" style={{ padding: 24 }}>
          <h2>Dialog & sheet</h2>
          <div style={{ display: 'flex', gap: 12 }}>
            <Button variant="secondary" onClick={() => setDialogOpen(true)}>Open dialog</Button>
            <Button variant="outline" onClick={() => setSheetOpen(true)}>Open sheet</Button>
          </div>
        </section>
      </div>

      <Dialog open={dialogOpen} title="Submit for review" onClose={() => setDialogOpen(false)}><p>This deliverable will be reviewed against the gig rubric.</p><Button onClick={() => { setDialogOpen(false); setButtonMessage('Demo submission received. No application or deliverable was saved.') }}>Submit demo</Button></Dialog>
      <Sheet open={sheetOpen} title="Gig filters" onClose={() => setSheetOpen(false)}><p>Filter results by type, effort, budget, and deadline.</p></Sheet>
    </main>
  )
}
