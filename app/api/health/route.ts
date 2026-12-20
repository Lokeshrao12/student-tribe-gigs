import { NextResponse } from 'next/server'
import { hasSupabaseConfig } from '@/lib/env'

export function GET(): NextResponse {
  return NextResponse.json({
    status: 'ok',
    authConfigured: hasSupabaseConfig(),
  })
}
