'use client'

import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

type BackButtonProps = {
  fallbackHref: string
  label: string
}

export function BackButton({ fallbackHref, label }: BackButtonProps) {
  const router = useRouter()

  function goBack() {
    const referrer = document.referrer
    if (referrer) {
      const previousPage = new URL(referrer)
      const isAuthPage = previousPage.pathname.startsWith('/login') || previousPage.pathname.startsWith('/signup')
      if (previousPage.origin === window.location.origin && !isAuthPage) {
        router.back()
        return
      }
    }
    router.push(fallbackHref)
  }

  return (
    <button className="app-back-button" type="button" onClick={goBack}>
      <ArrowLeft size={16} aria-hidden="true" />
      {label}
    </button>
  )
}
