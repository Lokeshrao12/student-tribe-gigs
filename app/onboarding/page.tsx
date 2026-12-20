'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, Sparkles } from 'lucide-react'
import { Badge, Button, Input } from '@/components/primitives'

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const skills = ['Reels', 'Design', 'Photography', 'Writing', 'Surveys', 'Social media']
  const [selected, setSelected] = useState<string[]>([])
  const [selectionError, setSelectionError] = useState('')

  return (
    <main className="onboarding">
      <div className="onboarding-card">
        <Badge tone="lime">Student onboarding</Badge>
        <div className="onboarding-progress"><span className={step >= 1 ? 'active' : ''}>1</span><i /><span className={step >= 2 ? 'active' : ''}>2</span><i /><span className={step >= 3 ? 'active' : ''}>3</span></div>
        {step === 1 ? <>
          <h1>What can you create?</h1><p>Choose the skills you want to prove first.</p>
          <div className="skill-picker">{skills.map((skill) => <button type="button" key={skill} className={selected.includes(skill) ? 'active' : ''} aria-pressed={selected.includes(skill)} onClick={() => { setSelected((current) => current.includes(skill) ? current.filter((item) => item !== skill) : [...current, skill]); setSelectionError('') }}>{selected.includes(skill) ? <Check size={15} /> : null}{skill}</button>)}</div>
          {selectionError ? <p className="auth-error" role="alert">{selectionError}</p> : null}
          <Button onClick={() => { if (!selected.length) setSelectionError('Choose at least one skill to continue.'); else setStep(2) }}>Continue</Button>
        </> : step === 2 ? <>
          <h1>Where are you available?</h1><p>Add your college and weekly availability.</p><p className="onboarding-selection">Selected skills: {selected.join(', ')}</p>
          <div className="onboarding-fields"><Input label="College" name="college" placeholder="Your college or university" /><Input label="Availability" name="availability" placeholder="Example: 8 hours per week" /></div>
          <div className="onboarding-actions"><button type="button" onClick={() => setStep(1)}>Back</button><Button onClick={() => setStep(3)}>Continue</Button></div>
        </> : <>
          <span className="success-mark"><Sparkles size={28} /></span><h1>You are ready to prove it.</h1><p>Add a starter proof now, or explore beginner-friendly gigs first.</p>
          <div className="onboarding-actions"><Button variant="outline" onClick={() => router.push('/gigs')}>Do it later</Button><Button onClick={() => router.push('/dashboard')}>Go to dashboard</Button></div>
        </>}
      </div>
    </main>
  )
}
