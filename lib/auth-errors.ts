type AuthErrorInfo = {
  code?: string | null
  message: string
}

export function isAuthRateLimitError(error: AuthErrorInfo): boolean {
  return Boolean(error.code?.includes('rate_limit') || /rate.?limit|too many requests|request this after/i.test(error.message))
}

export function authErrorMessage(error: AuthErrorInfo, action: 'login' | 'signup'): string {
  if (isAuthRateLimitError(error)) {
    return action === 'signup'
      ? 'Verification emails are temporarily limited. Wait before requesting another. If you already have an account, sign in instead.'
      : 'Sign-in requests are temporarily limited. Wait before trying again; repeated attempts will not help.'
  }
  if (error.code === 'email_not_confirmed') {
    return 'Verify your email address before signing in.'
  }
  if (action === 'login' && error.message.toLowerCase().includes('invalid login credentials')) {
    return 'Email or password is incorrect. Check that you are using the account you registered.'
  }
  return error.message
}
