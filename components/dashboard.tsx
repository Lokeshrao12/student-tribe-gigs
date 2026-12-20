'use client'

import { useState } from 'react'
import {
  ArrowRight,
  Bell,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  FileText,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Plus,
  Search,
  Settings,
  Sparkles,
  Star,
  Users,
  WalletCards,
  X,
} from 'lucide-react'

type View = 'overview' | 'projects' | 'developers' | 'proposals'
type Role = 'customer' | 'developer' | 'administrator'

const projects = [
  { name: 'Restaurant Website', category: 'Hospitality', budget: '₹45,000', deadline: '18 days', proposals: 8, status: 'In progress', initials: 'RW', tone: 'coral' },
  { name: 'Fitness Studio App', category: 'Web application', budget: '₹92,000', deadline: '32 days', proposals: 12, status: 'Open', initials: 'FS', tone: 'blue' },
  { name: 'Artisan Portfolio', category: 'Portfolio', budget: '₹28,000', deadline: '14 days', proposals: 5, status: 'Open', initials: 'AP', tone: 'violet' },
]

const developers = [
  { name: 'Rahul Sharma', role: 'Full-stack Developer', score: 96, skills: ['React', 'Node.js', 'PostgreSQL'], initials: 'RS', tone: 'indigo' },
  { name: 'Priya Nair', role: 'UI/UX & Frontend', score: 93, skills: ['Next.js', 'Figma', 'Tailwind'], initials: 'PN', tone: 'pink' },
  { name: 'Arjun Mehta', role: 'E-commerce Developer', score: 89, skills: ['Shopify', 'React', 'Payments'], initials: 'AM', tone: 'amber' },
]

export function Dashboard() {
  const [view, setView] = useState<View>('overview')
  const [role, setRole] = useState<Role>('customer')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [builderOpen, setBuilderOpen] = useState(false)

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <span className="brand-mark">W</span>
          <span>WebBridge</span>
          <button className="close-mobile" type="button" aria-label="Close navigation" onClick={() => setMobileOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <nav aria-label="Primary navigation">
          <NavItem icon={LayoutDashboard} label="Overview" active={view === 'overview'} onClick={() => setView('overview')} />
          <NavItem icon={Plus} label="Create Project" onClick={() => setBuilderOpen(true)} />
          <NavItem icon={BriefcaseBusiness} label="My Projects" active={view === 'projects'} onClick={() => setView('projects')} badge="3" />
          <NavItem icon={Users} label="Find Developers" active={view === 'developers'} onClick={() => setView('developers')} />
          <NavItem icon={FileText} label="Proposals" active={view === 'proposals'} onClick={() => setView('proposals')} badge="8" />
          <div className="nav-divider" />
          <NavItem icon={MessageSquare} label="Messages" badge="4" />
          <NavItem icon={WalletCards} label="Payments" />
        </nav>

        <div className="sidebar-footer">
          <NavItem icon={Settings} label="Settings" />
          <button className="profile-chip" type="button" onClick={() => setRole(role === 'customer' ? 'developer' : 'customer')}>
            <span className="avatar indigo">AK</span>
            <span className="profile-copy"><strong>Aisha Kapoor</strong><small>{role}</small></span>
            <ChevronDown size={16} />
          </button>
        </div>
      </aside>

      {mobileOpen ? <button className="backdrop" type="button" aria-label="Close navigation" onClick={() => setMobileOpen(false)} /> : null}

      <main>
        <header className="topbar">
          <button className="menu-button" type="button" aria-label="Open navigation" onClick={() => setMobileOpen(true)}>
            <Menu size={20} />
          </button>
          <label className="search-box">
            <Search size={18} />
            <input aria-label="Search" placeholder="Search projects, developers, proposals..." />
          </label>
          <div className="top-actions">
            <button className="icon-button" type="button" aria-label="Notifications"><Bell size={19} /><span className="notification-dot" /></button>
            <button className="primary-button" type="button" onClick={() => setBuilderOpen(true)}><Plus size={18} /> New project</button>
          </div>
        </header>

        <div className="content">
          {view === 'overview' ? <Overview setView={setView} openBuilder={() => setBuilderOpen(true)} /> : null}
          {view === 'projects' ? <Projects openBuilder={() => setBuilderOpen(true)} /> : null}
          {view === 'developers' ? <DevelopersPage /> : null}
          {view === 'proposals' ? <ProposalsPage /> : null}
        </div>
      </main>

      {builderOpen ? <RequirementBuilder onClose={() => setBuilderOpen(false)} /> : null}
    </div>
  )
}

type NavItemProps = {
  icon: typeof LayoutDashboard
  label: string
  active?: boolean
  badge?: string
  onClick?: () => void
}

function NavItem({ icon: Icon, label, active, badge, onClick }: NavItemProps) {
  return (
    <button className={`nav-item ${active ? 'active' : ''}`} type="button" onClick={onClick}>
      <Icon size={18} />
      <span>{label}</span>
      {badge ? <b>{badge}</b> : null}
    </button>
  )
}

function Overview({ setView, openBuilder }: { setView: (view: View) => void; openBuilder: () => void }) {
  return (
    <>
      <div className="welcome-row">
        <div>
          <p className="eyebrow">CUSTOMER WORKSPACE</p>
          <h1>Good morning, Aisha</h1>
          <p>Here is what is happening across your projects.</p>
        </div>
        <button className="secondary-button" type="button" onClick={openBuilder}><Sparkles size={17} /> Create with AI</button>
      </div>

      <div className="config-banner" role="status">
        <span><strong>Integration setup pending</strong> Supabase, Gemini, PostgreSQL and Razorpay use server-only configuration.</span>
        <span className="demo-label">UI preview</span>
      </div>

      <section className="stats-grid" aria-label="Project summary">
        <Stat icon={BriefcaseBusiness} tone="violet" value="12" label="Total projects" detail="+2 this month" />
        <Stat icon={Clock3} tone="amber" value="3" label="Active projects" detail="1 needs attention" />
        <Stat icon={FileText} tone="blue" value="25" label="Proposals" detail="+8 new" />
        <Stat icon={CircleDollarSign} tone="emerald" value="₹1.8L" label="Invested" detail="DEMO / SANDBOX" />
      </section>

      <div className="dashboard-grid">
        <section className="card">
          <CardHeader title="Recent projects" subtitle="Your latest project activity" action="View all" onAction={() => setView('projects')} />
          <ProjectTable />
        </section>
        <section className="card activity-card">
          <CardHeader title="Recent activity" subtitle="Updates from your workspace" />
          <div className="activity-list">
            <Activity tone="violet" icon={FileText} title="New proposal received" text="Rahul proposed on Restaurant Website" time="12 min ago" />
            <Activity tone="emerald" icon={Check} title="Milestone approved" text="Homepage design approved" time="2 hours ago" />
            <Activity tone="blue" icon={MessageSquare} title="New message" text="Priya sent a project update" time="Yesterday" />
          </div>
        </section>
      </div>

      <section className="card recommendations">
        <CardHeader title="Recommended developers" subtitle="Matched by skills, portfolio and availability" action="Browse all" onAction={() => setView('developers')} />
        <div className="developer-grid">
          {developers.map((developer) => <DeveloperCard key={developer.name} developer={developer} />)}
        </div>
      </section>
    </>
  )
}

type StatProps = { icon: typeof BriefcaseBusiness; tone: string; value: string; label: string; detail: string }

function Stat({ icon: Icon, tone, value, label, detail }: StatProps) {
  return (
    <article className="stat-card">
      <span className={`stat-icon ${tone}`}><Icon size={20} /></span>
      <span className="stat-copy"><strong>{value}</strong><small>{label}</small></span>
      <p>{detail}</p>
    </article>
  )
}

function CardHeader({ title, subtitle, action, onAction }: { title: string; subtitle: string; action?: string; onAction?: () => void }) {
  return (
    <div className="card-header">
      <div><h2>{title}</h2><p>{subtitle}</p></div>
      {action ? <button type="button" onClick={onAction}>{action} <ArrowRight size={15} /></button> : null}
    </div>
  )
}

function Activity({ tone, icon: Icon, title, text, time }: { tone: string; icon: typeof Check; title: string; text: string; time: string }) {
  return (
    <div className="activity-item">
      <span className={`activity-icon ${tone}`}><Icon size={16} /></span>
      <span><strong>{title}</strong><small>{text}</small></span>
      <time>{time}</time>
    </div>
  )
}

function ProjectTable() {
  return (
    <div className="project-table">
      <div className="table-head"><span>Project</span><span>Budget</span><span>Deadline</span><span>Proposals</span><span>Status</span></div>
      {projects.map((project) => (
        <div className="table-row" key={project.name}>
          <div className="project-name"><span className={`project-icon ${project.tone}`}>{project.initials}</span><span><strong>{project.name}</strong><small>{project.category}</small></span></div>
          <strong className="budget">{project.budget}</strong>
          <span>{project.deadline}</span>
          <span>{project.proposals}</span>
          <b className={`status ${project.status === 'Open' ? 'open' : 'progress'}`}>{project.status}</b>
        </div>
      ))}
    </div>
  )
}

function Projects({ openBuilder }: { openBuilder: () => void }) {
  return (
    <>
      <div className="page-heading"><div><p className="eyebrow">WORKSPACE</p><h1>My projects</h1></div><button className="primary-button" type="button" onClick={openBuilder}><Plus size={17} /> New project</button></div>
      <div className="filter-row"><div className="tabs"><button className="active" type="button">All <b>12</b></button><button type="button">Open <b>5</b></button><button type="button">In progress <b>3</b></button></div></div>
      <section className="card"><ProjectTable /></section>
    </>
  )
}

function DevelopersPage() {
  return (
    <>
      <div className="page-heading"><div><p className="eyebrow">MARKETPLACE</p><h1>Find developers</h1></div></div>
      <div className="developer-page-grid">{developers.map((developer) => <DeveloperCard key={developer.name} developer={developer} />)}</div>
    </>
  )
}

function ProposalsPage() {
  return (
    <>
      <div className="page-heading"><div><p className="eyebrow">APPLICATIONS</p><h1>Proposals</h1></div></div>
      <section className="card proposal-card">
        {developers.map((developer, index) => (
          <div className="proposal-row" key={developer.name}>
            <span className={`avatar ${developer.tone}`}>{developer.initials}</span>
            <span className="proposal-person"><strong>{developer.name}</strong><small>{developer.role}</small></span>
            <span><small>Project</small><strong>{projects[index]?.name}</strong></span>
            <span><small>Bid</small><strong>{['₹38,000', '₹85,000', '₹26,500'][index]}</strong></span>
            <button type="button">Review <ArrowRight size={14} /></button>
          </div>
        ))}
      </section>
    </>
  )
}

type Developer = (typeof developers)[number]

function DeveloperCard({ developer }: { developer: Developer }) {
  return (
    <article className="developer-card">
      <div className="developer-top">
        <span className={`avatar large ${developer.tone}`}>{developer.initials}</span>
        <span><strong>{developer.name}</strong><small>{developer.role}</small></span>
        <span className="match"><Star size={13} fill="currentColor" /> {developer.score}% match</span>
      </div>
      <div className="skill-list">{developer.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
      <button type="button">View profile <ArrowRight size={15} /></button>
    </article>
  )
}

function RequirementBuilder({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<'idea' | 'spec'>('idea')
  const [idea, setIdea] = useState('')

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="builder-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div><p className="eyebrow">AI REQUIREMENT BUILDER</p><h2 id="builder-title">Create a project</h2></div>
          <button type="button" aria-label="Close" onClick={onClose}><X size={19} /></button>
        </div>

        {step === 'idea' ? (
          <>
            <label className="field-label" htmlFor="project-idea">Describe your website idea</label>
            <textarea id="project-idea" value={idea} onChange={(event) => setIdea(event.target.value)} placeholder="I need a restaurant website with a menu, prices, table booking and contact details." />
            <div className="idea-tip"><Sparkles size={16} /><span>Gemini output will remain editable and require your approval before publication.</span></div>
            <div className="modal-actions"><button className="ghost-button" type="button" onClick={onClose}>Cancel</button><button className="primary-button" type="button" disabled={!idea.trim()} onClick={() => setStep('spec')}>Generate specification <ArrowRight size={16} /></button></div>
          </>
        ) : (
          <>
            <div className="spec-summary"><span className="success-icon"><Check size={18} /></span><span><strong>Restaurant Website</strong><small>Editable specification preview</small></span></div>
            <div className="spec-grid">
              <label><span>Category</span><input defaultValue="Hospitality website" /></label>
              <label><span>Budget</span><input defaultValue="₹45,000" /></label>
              <label><span>Required pages</span><input defaultValue="Home, Menu, Booking, Contact" /></label>
              <label><span>Complexity</span><input defaultValue="Medium" /></label>
            </div>
            <label className="field-label" htmlFor="criteria">Acceptance criteria</label>
            <textarea id="criteria" defaultValue={'- Responsive menu with prices\n- Working table booking form\n- Contact and location details'} />
            <div className="modal-actions"><button className="ghost-button" type="button" onClick={() => setStep('idea')}>Back</button><button className="primary-button" type="button" onClick={onClose}><Check size={16} /> Approve specification</button></div>
          </>
        )}
      </section>
    </div>
  )
}
