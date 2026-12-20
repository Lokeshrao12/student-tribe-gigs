export type AccountRole = 'STUDENT' | 'BRAND' | 'ADMIN'
export type SelfAssignableAccountRole = Exclude<AccountRole, 'ADMIN'>

const dashboardPaths: Record<AccountRole, string> = {
  STUDENT: '/dashboard',
  BRAND: '/brand',
  ADMIN: '/admin',
}

const loginPaths: Record<SelfAssignableAccountRole, string> = {
  STUDENT: '/login/developer',
  BRAND: '/login/customer',
}

export function dashboardPathForRole(role: AccountRole): string {
  return dashboardPaths[role]
}

export function loginPathForRole(role: SelfAssignableAccountRole): string {
  return loginPaths[role]
}

export function postLoginPath(role: AccountRole, requestedNext: string | null): string {
  const dashboardPath = dashboardPathForRole(role)
  if (!requestedNext || !requestedNext.startsWith('/') || requestedNext.startsWith('//') || requestedNext.includes('\\')) {
    return dashboardPath
  }

  const requestedPath = requestedNext.split(/[?#]/, 1)[0]
  const allowedPrefix = role === 'STUDENT' ? '/dashboard' : role === 'BRAND' ? '/brand' : '/admin'
  const alsoAllowed = role === 'BRAND'
    ? requestedPath === '/subscription' || requestedPath.startsWith('/subscription/')
    : role === 'STUDENT' && (requestedPath === '/coins' || requestedPath.startsWith('/coins/'))

  return requestedPath === allowedPrefix || requestedPath.startsWith(`${allowedPrefix}/`) || alsoAllowed
    ? requestedNext
    : dashboardPath
}
