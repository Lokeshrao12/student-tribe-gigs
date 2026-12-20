'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Badge, Button, Input } from '@/components/primitives'
import { createSupabaseBrowserClient } from '@/lib/supabase/client'
import { loginPathForRole, postLoginPath, type SelfAssignableAccountRole } from '@/lib/auth-routing'
import { selfAssignableRoleSchema } from '@/lib/roles'
import { authErrorMessage, isAuthRateLimitError } from '@/lib/auth-errors'

export function SignupForm({ initialRole }: { initialRole: SelfAssignableAccountRole }) {
  const [role, setRole] = useState<SelfAssignableAccountRole>(initialRole)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [adult, setAdult] = useState(false)
  const [error, setError] = useState('')
  const [emailRateLimited, setEmailRateLimited] = useState(false)
  const [message, setMessage] = useState('')
  const [confirmationRequired, setConfirmationRequired] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setMessage('')
    setEmailRateLimited(false)
    setConfirmationRequired(false)
    if (!adult) {
      setError('You must confirm that you are 18 or older.')
      return
    }
    setLoading(true)
    const supabase = createSupabaseBrowserClient()
    if (!supabase) {
      setError('Authentication is not configured. Add the Supabase environment variables.')
      setLoading(false)
      return
    }
    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { requested_role: role } },
      })
      if (authError) {
        setEmailRateLimited(isAuthRateLimitError(authError))
        setError(authErrorMessage(authError, 'signup'))
      }
      else if (data.session) {
        const roleResponse = await fetch('/api/auth/provision-role', { method: 'POST' })
        const roleResult = await roleResponse.json() as { role?: unknown; error?: string }
        if (!roleResponse.ok) {
          setError(roleResult.error || 'Account created, but server-side role setup needs attention.')
        } else {
          const assignedRole = selfAssignableRoleSchema.safeParse(roleResult.role)
          if (!assignedRole.success || assignedRole.data !== role) {
            setError('Account created, but the selected workspace could not be verified. Please contact support.')
          } else {
            window.location.assign(postLoginPath(assignedRole.data, null))
          }
        }
      } else {
        setConfirmationRequired(true)
        setMessage(`Account created. Verify your email, then sign in as a ${role === 'STUDENT' ? 'developer' : 'customer'} to finish setup.`)
      }
    } catch {
      setError('Could not reach Supabase. Check the Project URL and your network, then try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-form">
        <Link className="auth-brand" href="/"><span>ST</span> Student Tribe Gigs</Link>
        <div className="auth-card">
          <Badge tone="lime">18+ only</Badge><h1>Create your account</h1><p>Join as a developer or customer.</p>
          <div className="role-toggle" role="radiogroup" aria-label="Account role">
            <button type="button" role="radio" aria-checked={role === 'STUDENT'} className={role === 'STUDENT' ? 'active' : ''} onClick={() => setRole('STUDENT')}>Developer</button>
            <button type="button" role="radio" aria-checked={role === 'BRAND'} className={role === 'BRAND' ? 'active' : ''} onClick={() => setRole('BRAND')}>Customer</button>
          </div>
          <form onSubmit={handleSubmit}>
            <Input label="Email" name="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <Input label="Password" name="password" type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            <label className="adult-check"><input type="checkbox" checked={adult} onChange={(event) => setAdult(event.target.checked)} /> I confirm that I am 18 or older.</label>
            {error ? <p className="auth-error" role="alert">{error}{emailRateLimited ? <> <Link href={loginPathForRole(role)}>Go to {role === 'STUDENT' ? 'developer' : 'customer'} sign in</Link></> : null}</p> : null}
            {message ? <p className="auth-success" role="status">{message}{confirmationRequired ? <> <Link href={loginPathForRole(role)}>Continue to {role === 'STUDENT' ? 'developer' : 'customer'} sign in</Link></> : null}</p> : null}
            <Button type="submit" loading={loading} rightIcon={<ArrowRight size={17} />}>Create {role === 'STUDENT' ? 'developer' : 'customer'} account</Button>
          </form>
          <p className="auth-switch">Already joined? <Link href={loginPathForRole(role)}>Log in as {role === 'STUDENT' ? 'developer' : 'customer'}</Link></p>
        </div>
      </section>
      <aside className="auth-visual"><ShieldCheck size={48} /><h2>Proof before<br />pay-to-play.</h2><p>No application fees, no unpaid production tests, and no off-platform payment requests.</p></aside>
    </main>
  )
}
