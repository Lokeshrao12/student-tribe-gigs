import { z } from 'zod'

export const selfAssignableRoleSchema = z.enum(['STUDENT', 'BRAND'])
export type SelfAssignableRole = z.infer<typeof selfAssignableRoleSchema>
