import Link from 'next/link'
import { ShieldX } from 'lucide-react'

export default function ForbiddenPage() {
  return (
    <main className="permission-page"><ShieldX size={48} /><h1>Permission needed</h1><p>Your account role does not have access to this workspace.</p><Link href="/login">Choose the correct workspace</Link></main>
  )
}
