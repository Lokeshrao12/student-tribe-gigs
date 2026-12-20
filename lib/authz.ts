export type WebBridgeRole = 'customer' | 'developer' | 'administrator'

export type AuthContext = {
  authenticated: boolean
  role: WebBridgeRole | null
}

export function authorize(context: AuthContext, allowedRoles: readonly WebBridgeRole[]): boolean {
  if (!context.authenticated || !context.role) return false
  return allowedRoles.includes(context.role)
}
