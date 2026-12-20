import { SignupForm } from '@/components/signup-form'
import { selfAssignableRoleSchema } from '@/lib/roles'

type SignupPageProps = {
  searchParams: Promise<{ role?: string | string[] }>
}

export default async function SignupPage({ searchParams }: SignupPageProps) {
  const params = await searchParams
  const requestedRole = selfAssignableRoleSchema.safeParse(Array.isArray(params.role) ? params.role[0] : params.role)
  return <SignupForm initialRole={requestedRole.success ? requestedRole.data : 'STUDENT'} />
}
