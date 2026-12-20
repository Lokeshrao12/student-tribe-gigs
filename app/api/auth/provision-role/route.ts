import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import { selfAssignableRoleSchema } from '@/lib/roles'
import { createSupabaseServerClient } from '@/lib/supabase/server'

export async function POST(request: Request): Promise<NextResponse> {
  const supabase = await createSupabaseServerClient()
  if (!supabase) {
    return NextResponse.json({ error: 'Supabase authentication is not configured.' }, { status: 503 })
  }

  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError || !user) {
    return NextResponse.json({ error: 'Sign in before completing role setup.' }, { status: 401 })
  }

  if (user.app_metadata.role !== undefined && user.app_metadata.role !== null) {
    const assignedRole = selfAssignableRoleSchema.safeParse(user.app_metadata.role)
    if (assignedRole.success) {
      return NextResponse.json({ role: assignedRole.data })
    }
    return NextResponse.json({ error: 'This account role cannot use the developer or customer workspace.' }, { status: 403 })
  }

  let loginRequestedRole: unknown
  if (request.headers.get('content-type')?.includes('application/json')) {
    try {
      const body: unknown = await request.json()
      if (body && typeof body === 'object' && 'requestedRole' in body) {
        loginRequestedRole = body.requestedRole
      }
    } catch {
      return NextResponse.json({ error: 'The requested workspace could not be read.' }, { status: 400 })
    }
  }

  const registeredRole = selfAssignableRoleSchema.safeParse(user.user_metadata.requested_role)
  const requestedRole = registeredRole.success
    ? registeredRole
    : selfAssignableRoleSchema.safeParse(loginRequestedRole)
  if (!requestedRole.success) {
    return NextResponse.json({ error: 'Choose a developer or customer account type, then try signing in again.' }, { status: 403 })
  }

  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!serviceRoleKey || !supabaseUrl) {
    return NextResponse.json({ error: 'Server-side role provisioning is not configured.' }, { status: 503 })
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
  const { error: updateError } = await adminClient.auth.admin.updateUserById(user.id, {
    app_metadata: {
      ...user.app_metadata,
      role: requestedRole.data,
    },
  })
  if (updateError) {
    return NextResponse.json({ error: 'Could not complete server-side role setup.' }, { status: 502 })
  }

  return NextResponse.json({ role: requestedRole.data })
}
