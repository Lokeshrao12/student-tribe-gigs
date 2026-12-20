'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Button, Input } from '@/components/primitives'
import { createSupabaseBrowserClient } from '@/lib/supabase/client'
import { loginPathForRole, postLoginPath, type SelfAssignableAccountRole } from '@/lib/auth-routing'
import { selfAssignableRoleSchema } from '@/lib/roles'
import { authErrorMessage } from '@/lib/auth-errors'

const roleCopy = {
  STUDENT: {
    label: 'Developer',
    description: 'Log in to find campus gigs and manage your work.',
    visualTitle: <>Build your proof.<br />Find your next gig.</>,
    visualText: 'Your developer workspace keeps your gigs, applications, and proof in one place.',
  },
  BRAND: {
    label: 'Customer',
    description: 'Log in to create campus gigs and manage your drafts.',
    visualTitle: <>Create work.<br />Meet campus talent.</>,
    visualText: 'Your customer workspace is built for creating clear briefs and managing gig drafts.',
  },
} as const

export function RoleLoginForm({ role }: { role: SelfAssignableAccountRole }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [wrongRole, setWrongRole] = useState<SelfAssignableAccountRole | null>(null)
  const [loading, setLoading] = useState(false)
  const copy = roleCopy[role]

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setWrongRole(null)
    setLoading(true)
    const supabase = createSupabaseBrowserClient()
    if (!supabase) {
      setError('Sign-in is unavailable because Supabase is not configured. Please contact the project administrator.')
      setLoading(false)
      return
    }

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
      if (authError) {
        setError(authErrorMessage(authError, 'login'))
        return
      }

      const roleResponse = await fetch('/api/auth/provision-role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestedRole: role }),
      })
      let result: { role?: unknown; error?: string }
      try {
        result = await roleResponse.json() as { role?: unknown; error?: string }
      } catch {
        await supabase.auth.signOut()
        setError('Could not verify your account type. Please try signing in again.')
        return
      }

      if (!roleResponse.ok) {
        await supabase.auth.signOut()
        setError(result.error || 'Your account setup could not be completed. Please try again.')
        return
      }

      const assignedRole = selfAssignableRoleSchema.safeParse(result.role)
      if (!assignedRole.success) {
        await supabase.auth.signOut()
        setError('Your account does not have a supported workspace. Please register as a developer or customer.')
        return
      }
      if (assignedRole.data !== role) {
        await supabase.auth.signOut()
        setWrongRole(assignedRole.data)
        setError(`This account is registered as a ${roleCopy[assignedRole.data].label.toLowerCase()}. Use that workspace to sign in.`)
        return
      }

      const requestedNext = new URLSearchParams(window.location.search).get('next')
      window.location.assign(postLoginPath(assignedRole.data, requestedNext))
    } catch {
      setError('Could not reach the sign-in service. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-form">
        <Link className="auth-brand" href="/"><span>ST</span> Student Tribe Gigs</Link>
        <div className="auth-card">
          <span className="auth-kicker">STUDENT TRIBE GIGS · {copy.label.toUpperCase()}</span>
          <h1>{copy.label} sign in</h1>
          <p>{copy.description}</p>
          <form onSubmit={handleSubmit}>
            <Input label="Email" name="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <Input label="Password" name="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            {error ? <p className="auth-error" role="alert">{error}</p> : null}
            {wrongRole ? <p className="auth-switch">Go to <Link href={loginPathForRole(wrongRole)}>{roleCopy[wrongRole].label} sign in</Link>.</p> : null}
            <Button type="submit" loading={loading} rightIcon={<ArrowRight size={17} />}>Log in as {copy.label.toLowerCase()}</Button>
          </form>
          <p className="auth-switch">New here? <Link href={`/signup?role=${role}`}>Create a {copy.label.toLowerCase()} account</Link></p>
          <p className="auth-switch"><Link href="/login">Choose a different workspace</Link></p>
        </div>
      </section>
      <aside className="auth-visual"><ShieldCheck size={48} /><h2>{copy.visualTitle}</h2><p>{copy.visualText}</p></aside>
    </main>
  )
}
