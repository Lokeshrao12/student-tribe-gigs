import Link from 'next/link'
import { ArrowRight, BriefcaseBusiness, Code2, ShieldCheck } from 'lucide-react'

type LoginPageProps = {
  searchParams: Promise<{ next?: string | string[] }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams
  const requestedNext = Array.isArray(params.next) ? params.next[0] : params.next
  const safeNext = requestedNext?.startsWith('/') && !requestedNext.startsWith('//') && !requestedNext.includes('\\')
    ? `?${new URLSearchParams({ next: requestedNext }).toString()}`
    : ''

  return (
    <main className="auth-shell">
      <section className="auth-form">
        <Link className="auth-brand" href="/"><span>ST</span> Student Tribe Gigs</Link>
        <div className="auth-card">
          <span className="auth-kicker">STUDENT TRIBE GIGS</span>
          <h1>Choose your workspace</h1>
          <p>Sign in using the account type you selected during registration.</p>
          <div className="auth-role-options">
            <Link href={`/login/developer${safeNext}`}><Code2 size={22} /><span><strong>Developer</strong><small>Find gigs and manage your work</small></span><ArrowRight size={18} /></Link>
            <Link href={`/login/customer${safeNext}`}><BriefcaseBusiness size={22} /><span><strong>Customer</strong><small>Create gigs and manage drafts</small></span><ArrowRight size={18} /></Link>
          </div>
          <p className="auth-switch">New to Gigs? <Link href="/signup">Create an account</Link></p>
        </div>
      </section>
      <aside className="auth-visual"><ShieldCheck size={48} /><h2>One platform.<br />Two workspaces.</h2><p>Choose the workspace that matches your registration. You’ll go to the dashboard for your account type.</p></aside>
    </main>
  )
}
